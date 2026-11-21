<?php

use PHPUnit\Framework\TestCase;

require_once __DIR__ . '/../../controllers/AnalisisController.php';
require_once __DIR__ . '/../../models/IntegracionModel.php';

class RF13_TestUnitaria_ValoracionMedicaTest extends TestCase
{
    private array $sesionAnterior;
    private array $postAnterior;
    private array $serverAnterior;

    protected function setUp(): void
    {
        $this->sesionAnterior = $_SESSION ?? [];
        $this->postAnterior = $_POST;
        $this->serverAnterior = $_SERVER;
        $_SESSION = ['user_id' => 7, 'rol_codigo' => 'MED'];
        $_SERVER['REQUEST_METHOD'] = 'POST';
    }

    protected function tearDown(): void
    {
        $_SESSION = $this->sesionAnterior;
        $_POST = $this->postAnterior;
        $_SERVER = $this->serverAnterior;
        http_response_code(200);
    }

    private function respuesta(array $entrada): array
    {
        $_POST = $entrada;
        $controlador = (new ReflectionClass(AnalisisController::class))->newInstanceWithoutConstructor();
        $nivel = ob_get_level();
        ob_start();
        try {
            $controlador->valorarResultado();
            return json_decode((string) ob_get_clean(), true, 512, JSON_THROW_ON_ERROR);
        } finally {
            while (ob_get_level() > $nivel) ob_end_clean();
        }
    }

    public function testRechazaValoracionNoPermitida(): void
    {
        $respuesta = $this->respuesta(['id_analisis' => '10', 'valoracion' => 'aprobado']);
        $this->assertFalse($respuesta['success']);
        $this->assertSame('Valoración no permitida.', $respuesta['error']);
    }

    public function testDiscrepanciaExigeMotivo(): void
    {
        $respuesta = $this->respuesta(['id_analisis' => '10', 'valoracion' => 'discrepo', 'motivo' => '  ']);
        $this->assertFalse($respuesta['success']);
        $this->assertSame('Indique el motivo de la discrepancia.', $respuesta['error']);
    }

    public function testEvaluarDespuesNoNecesitaInformeNiMotivo(): void
    {
        $informe = $this->createMock(InformeClinicoModel::class);
        $informe->expects($this->once())->method('guardarValoracion')
            ->with(10, 7, 'evaluar_despues', null, null);
        $controlador = (new ReflectionClass(AnalisisController::class))->newInstanceWithoutConstructor();
        (new ReflectionProperty(AnalisisController::class, 'modeloInforme'))->setValue($controlador, $informe);
        $_POST = ['id_analisis' => '10', 'valoracion' => 'evaluar_despues'];
        ob_start();
        $controlador->valorarResultado();
        $respuesta = json_decode((string) ob_get_clean(), true, 512, JSON_THROW_ON_ERROR);
        $this->assertTrue($respuesta['success']);
    }

    public function testEstadisticasSeparanEvaluadosDePendientes(): void
    {
        $consulta = $this->createMock(PDOStatement::class);
        $consulta->method('fetchAll')->with(PDO::FETCH_ASSOC)->willReturn([[
            'evaluados' => 2, 'coincidencias' => 1, 'discrepancias' => 1, 'sin_evaluar' => 3,
        ]]);
        $conexion = $this->createMock(PDO::class);
        $conexion->expects($this->once())->method('query')->with($this->callback(
            fn(string $sql): bool => str_contains($sql, "v.valoracion IN ('coincido','discrepo')")
                && str_contains($sql, "v.valoracion = 'evaluar_despues'")
                && str_contains($sql, 'AS evaluados')
                && str_contains($sql, 'AS sin_evaluar')
        ))->willReturn($consulta);
        $filas = (new IntegracionModel($conexion))->obtenerCalidadModelo();
        $this->assertSame(2, $filas[0]['evaluados']);
        $this->assertSame(3, $filas[0]['sin_evaluar']);
    }
}
