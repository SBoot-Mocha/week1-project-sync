// Interfaz genérica
public interface Descuento {
    double obtenerDescuento();
}

// Tipos de descuento
public class DescuentoNormal implements Descuento {
    public double obtenerDescuento() { return 0.0; }
}

public class DescuentoVIP implements Descuento {
    public double obtenerDescuento() { return 0.2; }
}

public class DescuentoEmpleado implements Descuento {
    public double obtenerDescuento() { return 0.3; }
}
