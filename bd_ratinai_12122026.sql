-- --------------------------------------------------------
-- Host:                         3.234.44.67
-- Versión del servidor:         8.0.46-0ubuntu0.24.04.6 - (Ubuntu)
-- SO del servidor:              Linux
-- HeidiSQL Versión:             12.17.0.7270
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Volcando estructura de base de datos para railway
CREATE DATABASE IF NOT EXISTS `railway` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `railway`;

-- Volcando estructura para tabla railway.analisis_retinales
CREATE TABLE IF NOT EXISTS `analisis_retinales` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_medico` int NOT NULL,
  `id_paciente` int DEFAULT NULL,
  `id_carpeta` int DEFAULT NULL,
  `ojo` enum('derecho','izquierdo') DEFAULT NULL,
  `fecha_captura` datetime DEFAULT NULL,
  `version_modelo` varchar(50) DEFAULT NULL,
  `es_retinografia` tinyint(1) DEFAULT NULL,
  `probabilidad_retinografia` decimal(5,2) DEFAULT NULL,
  `es_evaluable` tinyint(1) DEFAULT NULL,
  `probabilidad_calidad` decimal(5,2) DEFAULT NULL,
  `motivo_rechazo` varchar(255) DEFAULT NULL,
  `salida_original_json` longtext,
  `hash_imagen` char(64) DEFAULT NULL,
  `imagen_path` varchar(255) NOT NULL,
  `resultado_principal` varchar(50) DEFAULT NULL,
  `probabilidad_principal` decimal(5,2) DEFAULT NULL,
  `probabilidad_normal` decimal(5,2) DEFAULT NULL,
  `probabilidad_diabetes` decimal(5,2) DEFAULT NULL,
  `probabilidad_glaucoma` decimal(5,2) DEFAULT NULL,
  `probabilidad_catarata` decimal(5,2) DEFAULT NULL,
  `diagnostico_medico` varchar(1000) DEFAULT NULL,
  `alerta_anomalia` tinyint(1) NOT NULL DEFAULT '0',
  `es_referencial` tinyint(1) NOT NULL DEFAULT '1',
  `tiempo_analisis` decimal(6,3) DEFAULT NULL,
  `fecha_analisis` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_analisis_medico` (`id_medico`),
  KEY `idx_analisis_paciente` (`id_paciente`),
  KEY `idx_analisis_carpeta` (`id_carpeta`),
  CONSTRAINT `fk_analisis_carpeta` FOREIGN KEY (`id_carpeta`) REFERENCES `carpetas_paciente` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_analisis_medico` FOREIGN KEY (`id_medico`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_analisis_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=137 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.carpetas_paciente
CREATE TABLE IF NOT EXISTS `carpetas_paciente` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_paciente` int NOT NULL,
  `id_medico` int NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `fecha_creacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_carpeta_paciente` (`id_paciente`),
  KEY `idx_carpeta_medico` (`id_medico`),
  CONSTRAINT `fk_carpeta_medico` FOREIGN KEY (`id_medico`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_carpeta_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.configuraciones_almacenamiento
CREATE TABLE IF NOT EXISTS `configuraciones_almacenamiento` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_establecimiento` int NOT NULL,
  `proveedor` enum('local','google_drive','sharepoint','onedrive') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'local',
  `configuracion_cifrada` longtext COLLATE utf8mb4_unicode_ci,
  `activo` tinyint(1) NOT NULL DEFAULT '1',
  `ultima_prueba_estado` enum('sin_probar','correcta','fallida') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'sin_probar',
  `ultima_prueba_mensaje` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ultima_prueba_fecha` datetime DEFAULT NULL,
  `fecha_creacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_actualizacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_configuracion_establecimiento` (`id_establecimiento`),
  CONSTRAINT `fk_configuracion_establecimiento` FOREIGN KEY (`id_establecimiento`) REFERENCES `establecimientos` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.establecimientos
CREATE TABLE IF NOT EXISTS `establecimientos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `direccion` varchar(200) DEFAULT NULL,
  `latitud` decimal(10,7) DEFAULT NULL,
  `longitud` decimal(10,7) DEFAULT NULL,
  `tipo` enum('publico','privado') DEFAULT NULL,
  `ruc` varchar(11) DEFAULT NULL,
  `id_usuario` int DEFAULT NULL COMMENT 'ID del usuario ADM propietario del establecimiento',
  PRIMARY KEY (`id`),
  KEY `idx_establecimientos_id_usuario` (`id_usuario`),
  CONSTRAINT `establecimientos_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.informes_clinicos
CREATE TABLE IF NOT EXISTS `informes_clinicos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_analisis` int NOT NULL,
  `texto_generado` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `texto_editado` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `estado` enum('borrador','aprobado') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'borrador',
  `version` int NOT NULL DEFAULT '1',
  `id_autor_borrador` int NOT NULL,
  `id_aprobador` int DEFAULT NULL,
  `fecha_generacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_actualizacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `fecha_aprobacion` datetime DEFAULT NULL,
  `ruta_pdf` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hash_pdf` char(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_informe_analisis` (`id_analisis`),
  KEY `idx_informe_estado` (`estado`),
  KEY `idx_informe_autor` (`id_autor_borrador`),
  KEY `fk_informe_aprobador` (`id_aprobador`),
  CONSTRAINT `fk_informe_analisis` FOREIGN KEY (`id_analisis`) REFERENCES `analisis_retinales` (`id`),
  CONSTRAINT `fk_informe_aprobador` FOREIGN KEY (`id_aprobador`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `fk_informe_autor` FOREIGN KEY (`id_autor_borrador`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=52 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.maestro
CREATE TABLE IF NOT EXISTS `maestro` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tipo` varchar(50) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  `descripcion` varchar(100) NOT NULL,
  `orden` int DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.migraciones_esquema
CREATE TABLE IF NOT EXISTS `migraciones_esquema` (
  `nombre` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `hash_archivo` char(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fecha_aplicacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.pacientes
CREATE TABLE IF NOT EXISTS `pacientes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `dni` varchar(15) NOT NULL,
  `codigo_paciente` varchar(20) NOT NULL,
  `nombres` varchar(100) DEFAULT NULL,
  `apellidos` varchar(100) DEFAULT NULL,
  `fecha_registro` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `dni` (`dni`),
  UNIQUE KEY `codigo_paciente` (`codigo_paciente`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.sincronizaciones_informes
CREATE TABLE IF NOT EXISTS `sincronizaciones_informes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_informe` int NOT NULL,
  `id_establecimiento` int NOT NULL,
  `proveedor` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `clave_idempotencia` char(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `estado` enum('pendiente','completada','fallida') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pendiente',
  `ruta_remota` varchar(1000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `intentos` int NOT NULL DEFAULT '0',
  `ultimo_error` varchar(1000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fecha_creacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_actualizacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `fecha_completada` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_sincronizacion_idempotente` (`clave_idempotencia`),
  KEY `idx_sincronizacion_estado` (`estado`),
  KEY `idx_sincronizacion_establecimiento` (`id_establecimiento`),
  KEY `fk_sincronizacion_informe` (`id_informe`),
  CONSTRAINT `fk_sincronizacion_establecimiento` FOREIGN KEY (`id_establecimiento`) REFERENCES `establecimientos` (`id`),
  CONSTRAINT `fk_sincronizacion_informe` FOREIGN KEY (`id_informe`) REFERENCES `informes_clinicos` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.solicitudes_establecimiento
CREATE TABLE IF NOT EXISTS `solicitudes_establecimiento` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre_centro` varchar(100) NOT NULL,
  `direccion` varchar(200) NOT NULL,
  `latitud` decimal(10,7) DEFAULT NULL,
  `longitud` decimal(10,7) DEFAULT NULL,
  `tipo` enum('publico','privado') NOT NULL,
  `ruc` varchar(11) NOT NULL,
  `dni_titular` varchar(8) NOT NULL,
  `nombres_titular` varchar(100) NOT NULL,
  `apellidos_titular` varchar(100) NOT NULL,
  `telefono` varchar(15) NOT NULL,
  `correo_contacto` varchar(100) NOT NULL,
  `id_usuario_solicitante` int DEFAULT NULL COMMENT 'ID del usuario ADM que generó esta solicitud (NULL si fue solicitud pública)',
  `evidencia_1` mediumtext,
  `evidencia_1_nombre` varchar(255) DEFAULT NULL,
  `evidencia_2` mediumtext,
  `evidencia_2_nombre` varchar(255) DEFAULT NULL,
  `estado` enum('pendiente','aprobado','rechazado') NOT NULL DEFAULT 'pendiente',
  `fecha_solicitud` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `solicitudes_ibfk_1` (`id_usuario_solicitante`),
  CONSTRAINT `solicitudes_ibfk_1` FOREIGN KEY (`id_usuario_solicitante`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.usuarios
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `rol_codigo` varchar(20) NOT NULL,
  `establecimiento_id` int DEFAULT NULL,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `cmp` varchar(20) DEFAULT NULL,
  `especialidad` varchar(100) DEFAULT NULL,
  `es_password_temporal` tinyint(1) DEFAULT '0',
  `activo` tinyint(1) DEFAULT '1',
  `ultimo_acceso` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `correo` (`correo`),
  KEY `establecimiento_id` (`establecimiento_id`),
  CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`establecimiento_id`) REFERENCES `establecimientos` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=106 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- La exportación de datos fue deseleccionada.

-- Volcando estructura para tabla railway.valoraciones_ia
CREATE TABLE IF NOT EXISTS `valoraciones_ia` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_analisis` int NOT NULL,
  `id_medico` int NOT NULL,
  `valoracion` enum('coincido','discrepo','evaluar_despues') COLLATE utf8mb4_unicode_ci NOT NULL,
  `motivo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `comentario` varchar(1000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fecha_valoracion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_actualizacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_valoracion_analisis` (`id_analisis`),
  KEY `idx_valoracion_medico` (`id_medico`),
  KEY `idx_valoracion_tipo` (`valoracion`),
  CONSTRAINT `fk_valoracion_analisis` FOREIGN KEY (`id_analisis`) REFERENCES `analisis_retinales` (`id`),
  CONSTRAINT `fk_valoracion_medico` FOREIGN KEY (`id_medico`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- La exportación de datos fue deseleccionada.

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
