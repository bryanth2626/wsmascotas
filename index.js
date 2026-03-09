const express = require('express')
const mysql = require ('mysql2')
const bodyParser= require('body-parser')

const app= express ()
app.use (bodyParser.json())

//configuracion d acceso

const db= mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'dbmascotas'
})

//apertura de conexion

db.connect((err) =>{
  if(err) throw err;
  console.log("Conectado a la BD MASCOTAS")
})

//iniciar el servidor

const PORT= 3000

//VERBO == ACCION = INTENCION
//GET : LEER
//POST : CREAR
//PUT : ACTUALIZAR
//DELETE: ELIMINAR 

app.post('/mascotas', (req, res )=> {
  //¿Y LOS DATOS QUE QUEREMOS GUARDAR?
  const {tipo, nombre, color, pesokg} = req.body



  //comodin, evita los ataques por sqlinjection
  const sql = "INSERT INTO mascotas (tipo, nombre, color, pesoKG) VALUES (?,?,?,?)"
  db.query(sql, [tipo, nombre, color, pesokg], (err, results)=>{

    if(err) return res.status(500).send({
      success: false,
      message:"No se encontró el registro"})
      //que hacemos cuando logramos registrar?

    res.send({
      success:true,
      message: 'Nueva mascota registrada',
      id: results.insertId
    })
  })
})
app.post('/mascotas', (req, res )=> {
  const sql= "SELECT * FROM mascotas LIMIT 10"
  db.query(sql,(err, results)=>{
    if(err) return res.status(500).send({ message: 'Error acceso a datos '})
    res.json(results)
})
})
app.post('/mascotas', (req, res )=> {
  res.send({'proceso': 'PUT'})
})
app.post('/mascotas', (req, res )=> {
  res.send({'proceso': 'DELETE'})
})
//En un ws para eliminar jun registro, pasamos la pl como parte de la ruta
//ejemplo: Delete. miwebsercive.com/cliente/379

app.put('/mascotas', (req, res) =>{
  const {id} = req.params
  const {tipo, nombre, color, pesokg} = req.body
  const sql ="UPDATE mascotas SET tipo=?, nombre = ?, color =?, pesokg=? WHERE id= ?"

  db.query(sql,[tipo, nombre, color, pesokg, id], (err, results) => {
    if (err){
      return res.status(500).send({
        success: false,
        message: 'No se concretó la actualizacion',
      })
    }
    return res.send({
      success: true,
      message: ' Registro actualizado'
    })

  })
})

app.delete('/mascotas/:id', (req, res)=> {
  //¿de done obtenemos el id a borrar => endpoint (url)

  const { id } = req.params
  const sql= "DELETE FROM mascotas WHERE id = ?"

  db.query(sql,[id],(err, results)=>{
    if(err){
      res.status(500).send({
        success: false,
        message:'No se puede eliminar el registro'
      })
    }

    if(results.affectedRows==0){
      res.send(404).send({
      success: true,
      rows: results.affectedRows,
      message: 'No existe la mascota'
      })
    }
    return res.send({
      success: true,
      message:'Eliminado correctamente'
    })
  
  })


})



app.listen(PORT, () => {
  console.log("Servidor iniciado correctamente en http://localhost:3000")
})