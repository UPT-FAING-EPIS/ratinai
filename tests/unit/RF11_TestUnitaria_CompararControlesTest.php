<?php

use PHPUnit\Framework\TestCase;

require_once __DIR__ . '/../../models/AnalisisModel.php';

class RF11_TestUnitaria_CompararControlesTest extends TestCase
{
    private function comparar(array $filas): ?array
    {
        $consulta = $this->createMock(PDOStatement::class);
        $consulta->expects($this->once())->method('execute')->with([
            'id_medico' => 7, 'id_primero' => 10, 'id_segundo' => 11,
        ])->willReturn(true);
        $consulta->method('fetchAll')->with(PDO::FETCH_ASSOC)->willReturn($filas);
        $conexion = $this->createMock(PDO::class);
        $conexion->expects($this->once())->method('prepare')->with($this->callback(
            fn(string $sql): bool => str_contains($sql, 'a.id_medico = :id_medico')
                && str_contains($sql, 'a.id IN (:id_primero, :id_segundo)')
        ))->willReturn($consulta);
        $modelo = (new ReflectionClass(AnalisisModel::class))->newInstanceWithoutConstructor();
        $propiedad = new ReflectionProperty(AnalisisModel::class, 'db');
        $propiedad->setValue($modelo, $conexion);
        return $modelo->compararControles(10, 11, 7);
    }

    private function filas(): array
    {
        return [
            ['id' => 10, 'id_paciente' => 3, 'id_carpeta' => null, 'ojo' => 'derecho', 'version_modelo' => 'v1'],
            ['id' => 11, 'id_paciente' => 3, 'id_carpeta' => null, 'ojo' => 'derecho', 'version_modelo' => 'v2'],
        ];
    }

    public function testComparaControlesDelMismoOjoYAdvierteVersionDistinta(): void
    {
        $resultado = $this->comparar($this->filas());
        $this->assertCount(2, $resultado['controles']);
        $this->assertTrue($resultado['versiones_diferentes']);
    }

    public function testRechazaOtroOjoYOtraCarpeta(): void
    {
        $filas = $this->filas();
        $filas[1]['ojo'] = 'izquierdo';
        $this->assertNull($this->comparar($filas));
        $filas[1]['ojo'] = 'derecho';
        $filas[1]['id_carpeta'] = 4;
        $this->assertNull($this->comparar($filas));
    }

    public function testNoComparaSiFaltaUnoDeLosControlesAutorizados(): void
    {
        $this->assertNull($this->comparar([$this->filas()[0]]));
    }
}
