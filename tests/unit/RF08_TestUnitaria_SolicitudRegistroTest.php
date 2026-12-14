<?php

use PHPUnit\Framework\TestCase;

require_once __DIR__ . '/../../controllers/SolicitudController.php';

class RF08_TestUnitaria_SolicitudRegistroTest extends TestCase
{
    private const PNG_MINIMO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lXcAAAAASUVORK5CYII=';

    public function testAceptaUnaEvidenciaPngRealYUnaSegundaOpcionalVacia(): void
    {
        $this->assertTrue(validarEvidenciaSolicitada(self::PNG_MINIMO, 'centro.png', true));
        $this->assertTrue(validarEvidenciaSolicitada(null, null, false));
        $this->assertFalse(validarEvidenciaSolicitada(null, null, true));
    }

    public function testRechazaEvidenciaConTipoFalsoONombreInseguro(): void
    {
        $this->assertFalse(validarEvidenciaSolicitada(self::PNG_MINIMO, 'centro.pdf', true));
        $this->assertFalse(validarEvidenciaSolicitada(self::PNG_MINIMO, '../centro.png', true));
        $this->assertFalse(validarEvidenciaSolicitada('data:application/pdf;base64,' . base64_encode('texto'), 'centro.pdf', true));
    }

    public function testRechazaEvidenciaMayorDeDoscientosKilobytes(): void
    {
        $contenido = 'data:image/png;base64,' . base64_encode(str_repeat('A', TAMANO_MAXIMO_EVIDENCIA_BYTES + 1));
        $this->assertFalse(validarEvidenciaSolicitada($contenido, 'centro.png', true));
    }

    public function testAceptaUbicacionCompletaYTrataLaUbicacionComoOpcional(): void
    {
        $this->assertSame([-18.01, -70.25], obtenerCoordenadasOpcionales([
            'latitud' => ' -18.01 ', 'longitud' => ' -70.25 ',
        ]));
        $this->assertSame([null, null], obtenerCoordenadasOpcionales([]));
    }

    public function testNoGuardaCoordenadasIncompletasOFueraDeRango(): void
    {
        $this->assertSame([null, null], obtenerCoordenadasOpcionales(['latitud' => '-18.01']));
        $this->assertSame([null, null], obtenerCoordenadasOpcionales([
            'latitud' => '91', 'longitud' => '-70.25',
        ]));
    }
}
