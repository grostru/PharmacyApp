package com.farmaciarota.data.repository

import com.farmaciarota.data.model.Farmacia
import com.farmaciarota.data.model.FarmaciasResponse
import io.ktor.client.*
import io.ktor.client.call.*
import io.ktor.client.plugins.contentnegotiation.*
import io.ktor.client.request.*
import io.ktor.serialization.kotlinx.json.*
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import kotlinx.datetime.*
import kotlinx.serialization.json.Json

class FarmaciaRepository {
    private val httpClient = HttpClient {
        install(ContentNegotiation) {
            json(Json {
                ignoreUnknownKeys = true
                isLenient = true
            })
        }
    }

    private val farmaciasRota = listOf(
        Farmacia(
            id = "sanchez-mejia",
            nombre = "Farmacia Lcdos. Sánchez-Mejía",
            direccion = "C/ Gravina, 5",
            telefono = "956 81 01 48",
            servicios = listOf("Homeopatía", "Formulación magistral", "Tensión arterial"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "central",
            nombre = "Farmacia Central",
            direccion = "C/ Cádiz, 12",
            telefono = "956 81 02 15",
            servicios = listOf("Dermocosmética", "Nutrición", "Análisis"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "nueva",
            nombre = "Farmacia Nueva",
            direccion = "Avda. de la Marina, 8",
            telefono = "956 81 03 22",
            servicios = listOf("Pediatría", "Ortopedia", "Vacunas"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "san-roque",
            nombre = "Farmacia San Roque",
            direccion = "C/ San Roque, 18",
            telefono = "956 81 04 33",
            servicios = listOf("Homeopatía", "Fitoterapia", "Análisis"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "rosario",
            nombre = "Farmacia del Rosario",
            direccion = "C/ Virgen del Rosario, 25",
            telefono = "956 81 05 44",
            servicios = listOf("Dermocosmética", "Nutrición", "SPD"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "plaza",
            nombre = "Farmacia de la Plaza",
            direccion = "Plaza de España, 3",
            telefono = "956 81 06 55",
            servicios = listOf("Pediatría", "Análisis", "Tensión arterial"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "costa",
            nombre = "Farmacia Costa Ballena",
            direccion = "Urb. Costa Ballena, Local 12",
            telefono = "956 81 07 66",
            servicios = listOf("Dermocosmética", "Ortopedia", "Vacunas"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "alameda",
            nombre = "Farmacia Alameda",
            direccion = "C/ Alameda, 14",
            telefono = "956 81 08 77",
            servicios = listOf("Homeopatía", "Nutrición", "SPD"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "luna",
            nombre = "Farmacia Luna",
            direccion = "C/ Luna, 7",
            telefono = "956 81 09 88",
            servicios = listOf("Fitoterapia", "Análisis", "Tensión arterial"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "mercado",
            nombre = "Farmacia del Mercado",
            direccion = "Plaza del Mercado, 2",
            telefono = "956 81 10 99",
            servicios = listOf("Pediatría", "Dermocosmética", "Vacunas"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        ),
        Farmacia(
            id = "constitucion",
            nombre = "Farmacia Constitución",
            direccion = "C/ Constitución, 31",
            telefono = "956 81 11 00",
            servicios = listOf("Ortopedia", "Nutrición", "SPD"),
            horarioNormal = "9:00 - 22:00",
            horarioGuardia = "22:00 - 9:00"
        )
    )

    private fun calcularFarmaciaGuardia(fecha: LocalDate = Clock.System.todayIn(TimeZone.currentSystemDefault())): Farmacia {
        val inicioAno = LocalDate(fecha.year, 1, 1)
        val diasTranscurridos = fecha.toEpochDays() - inicioAno.toEpochDays()
        val indice = diasTranscurridos % farmaciasRota.size
        return farmaciasRota[indice]
    }

    suspend fun scrapearFarmaciasGuardia(): Farmacia? {
        return try {
            val fuentes = listOf(
                "https://rotaaldia.com/farmacias-guardia",
                "https://www.cofcadiz.es/farmacias-guardia"
            )

            for (url in fuentes) {
                try {
                    val response = httpClient.get(url) {
                        headers {
                            append("User-Agent", "Mozilla/5.0 (compatible; FarmaciaGuardiaBot/1.0)")
                        }
                    }
                    
                    if (response.status.value in 200..299) {
                        val html: String = response.body()
                        val farmaciaEncontrada = buscarFarmaciaEnHTML(html)
                        if (farmaciaEncontrada != null) {
                            return farmaciaEncontrada
                        }
                    }
                } catch (e: Exception) {
                    println("Error scraping $url: ${e.message}")
                    continue
                }
            }
            null
        } catch (e: Exception) {
            println("Error en web scraping: ${e.message}")
            null
        }
    }

    private fun buscarFarmaciaEnHTML(html: String): Farmacia? {
        for (farmacia in farmaciasRota) {
            val nombreSimplificado = farmacia.nombre.lowercase().replace(Regex("[^a-z]"), "")
            if (html.lowercase().contains(nombreSimplificado)) {
                return farmacia
            }
        }
        return null
    }

    fun getFarmacias(): Flow<FarmaciasResponse> = flow {
        try {
            // Intentar obtener datos via web scraping
            val farmaciaScrapeda = scrapearFarmaciasGuardia()
            
            // Si no se encuentra via scraping, usar algoritmo automático
            val farmaciaGuardia = farmaciaScrapeda ?: calcularFarmaciaGuardia()
            
            // Filtrar otras farmacias (excluir la de guardia)
            val otrasFarmacias = farmaciasRota.filter { it.id != farmaciaGuardia.id }
            
            emit(FarmaciasResponse(
                farmaciaGuardia = farmaciaGuardia,
                otrasFarmacias = otrasFarmacias,
                fechaActualizacion = Clock.System.now().toString(),
                metodo = if (farmaciaScrapeda != null) "scraping" else "algoritmo"
            ))
        } catch (e: Exception) {
            // Fallback: usar solo algoritmo automático
            val farmaciaGuardia = calcularFarmaciaGuardia()
            val otrasFarmacias = farmaciasRota.filter { it.id != farmaciaGuardia.id }
            
            emit(FarmaciasResponse(
                farmaciaGuardia = farmaciaGuardia,
                otrasFarmacias = otrasFarmacias,
                fechaActualizacion = Clock.System.now().toString(),
                metodo = "fallback"
            ))
        }
    }
}
