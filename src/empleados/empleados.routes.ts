import { Context, Hono } from "hono";
import { 
  consultarEmpleado, 
  insertarEmpleado, 
  actualizarEmpleado, 
  eliminarEmpleado 
} from "../database/database.service.js";

const empleados = new Hono();

// Obtener empleados
empleados.get('/get', async (c: Context) => {
  console.log("Petición cliente");

  const list: any = await consultarEmpleado(c.env.DB);
  return c.json({ result: "Consultado", data: list.results });
});

// Insertar un empleado
empleados.post('/create', async (c: Context) => {
  try {
    const body = await c.req.json();
    const { nombre, puesto, salario, fecha_contratacion } = body;

    if (!nombre || !puesto || !salario || !fecha_contratacion) {
      return c.json({ success: false, message: "Todos los campos son obligatorios" }, 400);
    }

    const response = await insertarEmpleado(c.env.DB, nombre, puesto, salario, fecha_contratacion);
    return c.json(response);
  } catch (error) {
    console.error("Error en /create:", error);
    return c.json({ success: false, message: "Error interno del servidor" }, 500);
  }
});

// Actualizar un empleado
empleados.put('/update/:id', async (c: Context) => {
  try {
    const id = Number(c.req.param("id"));
    const data = await c.req.json(); // Captura todo el cuerpo de la petición

    if (!id || !data.nombre || !data.puesto || !data.salario || !data.fecha_contratacion) {
      return c.json({ success: false, message: "Todos los campos son obligatorios" }, 400);
    }

    const response = await actualizarEmpleado(c.env.DB, id, data); // Se pasa `data` como un objeto
    return c.json(response);
  } catch (error) {
    console.error("Error en /update:", error);
    return c.json({ success: false, message: "Error interno del servidor" }, 500);
  }
});

// Eliminar un empleado
empleados.delete('/delete/:id', async (c: Context) => {
  try {
    const id = Number(c.req.param("id"));

    if (!id) {
      return c.json({ success: false, message: "El ID es obligatorio" }, 400);
    }

    const response = await eliminarEmpleado(c.env.DB, id);
    return c.json(response);
  } catch (error) {
    console.error("Error en /delete:", error);
    return c.json({ success: false, message: "Error interno del servidor" }, 500);
  }
});

export const handleEmpleadosRoutes = empleados
