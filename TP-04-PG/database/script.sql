CREATE TABLE IF NOT EXISTS provinces (
    id            SERIAL PRIMARY KEY,
    name          VARCHAR(100) NOT NULL,
    full_name     VARCHAR(150) NOT NULL,
    latitude      DOUBLE PRECISION,
    longitude     DOUBLE PRECISION,
    display_order INTEGER DEFAULT 0
);

INSERT INTO provinces (name, full_name, latitude, longitude, display_order) VALUES
('Ciudad Autónoma de Buenos Aires', 'Ciudad Autónoma de Buenos Aires', -34.61449949208265, -58.44587897519527, 1),
('Buenos Aires', 'Provincia de Buenos Aires', -36.675762, -60.561175, 2),
('Catamarca', 'Provincia de Catamarca', -28.469632, -65.779495, 3),
('Chaco', 'Provincia del Chaco', -26.508560, -60.001520, 4),
('Chubut', 'Provincia del Chubut', -43.787611, -68.547665, 5),
('Córdoba', 'Provincia de Córdoba', -32.131302, -64.349460, 6),
('Corrientes', 'Provincia de Corrientes', -28.001020, -57.949821, 7),
('Entre Ríos', 'Provincia de Entre Ríos', -32.052682, -59.230297, 8),
('Formosa', 'Provincia de Formosa', -25.149316, -59.586588, 9),
('Jujuy', 'Provincia de Jujuy', -23.683211, -65.418251, 10),
('La Pampa', 'Provincia de La Pampa', -36.617056, -64.290549, 11),
('La Rioja', 'Provincia de La Rioja', -29.967218, -67.731312, 12),
('Mendoza', 'Provincia de Mendoza', -34.999558, -68.846735, 13),
('Misiones', 'Provincia de Misiones', -26.957672, -54.572781, 14),
('Neuquén', 'Provincia del Neuquén', -38.522366, -69.985450, 15),
('Río Negro', 'Provincia de Río Negro', -40.413513, -67.529037, 16),
('Salta', 'Provincia de Salta', -24.781308, -65.412390, 17),
('San Juan', 'Provincia de San Juan', -31.521280, -68.527760, 18),
('San Luis', 'Provincia de San Luis', -33.300161, -66.337840, 19),
('Santa Cruz', 'Provincia de Santa Cruz', -49.314064, -69.961913, 20),
('Santa Fe', 'Provincia de Santa Fe', -31.610981, -60.698523, 21),
('Santiago del Estero', 'Provincia de Santiago del Estero', -27.794460, -64.265641, 22),
('Tierra del Fuego', 'Provincia de Tierra del Fuego', -54.806954, -68.303852, 23),
('Tucumán', 'Provincia de Tucumán', -26.824090, -65.221070, 24);
