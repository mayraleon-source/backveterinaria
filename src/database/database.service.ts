export async function consultarEmpleado(db: D1Database) {
  try {
    // Consulta preparada y ejecución
    const query = db.prepare('SELECT * FROM empleados');
    const row = await query.all();
    
    return row; // Puedes devolver el resultado si necesitas usarlo
  } catch (error) {
    console.error('Error al consultar el empleado:', error);
    return [];
  }
}
// empleado
export async function insertarEmpleado(
  db: D1Database, 
  nombre: string, 
  puesto: string, 
  salario: number, 
  fechaContratacion: string // Formato: 'YYYY-MM-DD'
) {
  try {
    // Consulta preparada con parámetros
    const query = db.prepare(
      'INSERT INTO empleados (nombre, puesto, salario, fecha_contratacion) VALUES (?, ?, ?, ?)'
    ).bind(nombre, puesto, salario, fechaContratacion);
    
    // Ejecutar la consulta
    await query.run();
    
    return { success: true, message: 'Empleado insertado correctamente' };
  } catch (error) {
    console.error('Error al insertar el empleado:', error);
    return { success: false, message: 'Error al insertar el empleado' };
  }
}

//editar empleado
export async function actualizarEmpleado(db: D1Database, id: number, data: any) {
  try {
    const query = db.prepare(`
      UPDATE empleados 
      SET nombre = ?, puesto = ?, salario = ?, fecha_contratacion = ?
      WHERE id = ?
    `);
    await query.bind(data.nombre, data.puesto, data.salario, data.fecha_contratacion, id).run();

    return { result: "Empleado actualizado correctamente" };
  } catch (error) {
    console.error('Error al actualizar el empleado:', error);
    return { result: "Error al actualizar el empleado" };
  }
}

//eliminar empleado
export async function eliminarEmpleado(db: D1Database, id: number) {
  try {
    const query = db.prepare('DELETE FROM empleados WHERE id = ?').bind(id);
    await query.run();

    return { success: true, message: "Empleado eliminado correctamente" };
  } catch (error) {
    console.error("Error al eliminar el empleado:", error);
    return { success: false, message: "Error al eliminar el empleado" };
  }
}