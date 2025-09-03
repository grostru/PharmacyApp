package com.farmaciarota.data.model

import kotlinx.serialization.Serializable

@Serializable
data class Farmacia(
    val id: String,
    val nombre: String,
    val direccion: String,
    val telefono: String,
    val servicios: List<String>,
    val horarioNormal: String,
    val horarioGuardia: String
)

@Serializable
data class FarmaciasResponse(
    val farmaciaGuardia: Farmacia,
    val otrasFarmacias: List<Farmacia>,
    val fechaActualizacion: String,
    val metodo: String
)
