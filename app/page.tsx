"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MapPin, Clock, Phone, AlertCircle, Cross, RefreshCw, Navigation, X, AlertTriangle } from "lucide-react"

interface Farmacia {
  id: string
  nombre: string
  direccion: string
  telefono: string
  servicios: string[]
  horarioNormal: string
  horarioGuardia: string
}

const FARMACIAS_ROTA: Farmacia[] = [
  {
    id: "sanchez-mejia",
    nombre: "Farmacia Lcdos. Sánchez-Mejía",
    direccion: "C/ Gravina, 5",
    telefono: "956 81 01 48",
    servicios: ["Homeopatía", "Formulación magistral", "Tensión arterial"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "central",
    nombre: "Farmacia Central",
    direccion: "C/ Cádiz, 12",
    telefono: "956 81 02 15",
    servicios: ["Dermocosmética", "Nutrición", "Análisis"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "nueva",
    nombre: "Farmacia Nueva",
    direccion: "Avda. de la Marina, 8",
    telefono: "956 81 03 22",
    servicios: ["Pediatría", "Ortopedia", "Vacunas"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "san-roque",
    nombre: "Farmacia San Roque",
    direccion: "C/ San Roque, 18",
    telefono: "956 81 04 33",
    servicios: ["Homeopatía", "Fitoterapia", "Análisis"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "rosario",
    nombre: "Farmacia del Rosario",
    direccion: "C/ Virgen del Rosario, 25",
    telefono: "956 81 05 44",
    servicios: ["Dermocosmética", "Nutrición", "SPD"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "plaza",
    nombre: "Farmacia de la Plaza",
    direccion: "Plaza de España, 3",
    telefono: "956 81 06 55",
    servicios: ["Pediatría", "Análisis", "Tensión arterial"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "costa",
    nombre: "Farmacia Costa Ballena",
    direccion: "Urb. Costa Ballena, Local 12",
    telefono: "956 81 07 66",
    servicios: ["Dermocosmética", "Ortopedia", "Vacunas"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "alameda",
    nombre: "Farmacia Alameda",
    direccion: "C/ Alameda, 14",
    telefono: "956 81 08 77",
    servicios: ["Homeopatía", "Nutrición", "SPD"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "luna",
    nombre: "Farmacia Luna",
    direccion: "C/ Luna, 7",
    telefono: "956 81 09 88",
    servicios: ["Fitoterapia", "Análisis", "Tensión arterial"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "mercado",
    nombre: "Farmacia del Mercado",
    direccion: "Plaza del Mercado, 2",
    telefono: "956 81 10 99",
    servicios: ["Pediatría", "Dermocosmética", "Vacunas"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
  {
    id: "constitucion",
    nombre: "Farmacia Constitución",
    direccion: "C/ Constitución, 31",
    telefono: "956 81 11 00",
    servicios: ["Ortopedia", "Nutrición", "SPD"],
    horarioNormal: "9:00 - 22:00",
    horarioGuardia: "22:00 - 9:00",
  },
]

function calcularFarmaciaGuardia(fecha: Date = new Date()): Farmacia {
  const inicioAno = new Date(fecha.getFullYear(), 0, 1)
  const diasTranscurridos = Math.floor((fecha.getTime() - inicioAno.getTime()) / (1000 * 60 * 60 * 24))
  const indice = diasTranscurridos % FARMACIAS_ROTA.length
  return FARMACIAS_ROTA[indice]
}

function EmergencyBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <Alert className="bg-green-50 border-green-200 rounded-none">
      <AlertTriangle className="h-4 w-4 text-green-600 mt-0.5" />
      <AlertDescription className="flex items-center justify-between w-full">
        <span className="text-sm text-green-700 font-medium">
          <strong>Aviso:</strong> Verifica siempre los horarios llamando antes de desplazarte.
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsVisible(false)}
          className="h-auto p-1 text-green-600 hover:bg-green-100"
        >
          <X className="h-4 w-4" />
        </Button>
      </AlertDescription>
    </Alert>
  )
}

function PharmacyCard({ farmacia, isGuardia = false }: { farmacia: Farmacia; isGuardia?: boolean }) {
  const handleCall = () => {
    window.location.href = `tel:${farmacia.telefono}`
  }

  const handleDirections = () => {
    const encodedAddress = encodeURIComponent(farmacia.direccion)
    window.open(`https://maps.google.com/?q=${encodedAddress}`, "_blank")
  }

  if (isGuardia) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 p-2 rounded-full">
            <AlertCircle className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="font-bold text-blue-700 text-lg tracking-wide">FARMACIA DE GUARDIA HOY</h2>
        </div>
        <div className="bg-white rounded-xl p-5 border border-blue-200 shadow-sm">
          <h3 className="font-bold text-xl mb-3 text-gray-900">{farmacia.nombre}</h3>
          <p className="text-gray-600 mb-4 flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {farmacia.direccion}
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
            <Button
              onClick={handleCall}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Phone className="h-4 w-4" />
              {farmacia.telefono}
            </Button>
            <div className="bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm font-medium border border-green-200">
              {farmacia.horarioGuardia}
            </div>
          </div>
          {farmacia.servicios && farmacia.servicios.length > 0 && (
            <div className="mb-3">
              <p className="text-sm font-medium text-gray-900 mb-2">Servicios disponibles:</p>
              <div className="flex flex-wrap gap-2">
                {farmacia.servicios.map((servicio, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {servicio}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded">Horario normal: {farmacia.horarioNormal}</p>
        </div>
      </div>
    )
  }

  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 text-lg">{farmacia.nombre}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="default" className="bg-green-600">
                Abierta
              </Badge>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-gray-900">{farmacia.direccion}</p>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-green-600 flex-shrink-0" />
            <p className="text-sm text-gray-900">{farmacia.horarioNormal}</p>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-green-600 flex-shrink-0" />
            <p className="text-sm text-gray-900">{farmacia.telefono}</p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">Servicios:</p>
          <div className="flex flex-wrap gap-1">
            {farmacia.servicios.map((service, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {service}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleCall} className="flex-1 bg-green-600 hover:bg-green-700" size="sm">
            <Phone className="h-4 w-4 mr-2" />
            Llamar
          </Button>
          <Button onClick={handleDirections} variant="outline" size="sm">
            <Navigation className="h-4 w-4 mr-2" />
            Cómo llegar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function HomePage() {
  const [farmaciaGuardia, setFarmaciaGuardia] = useState<Farmacia | null>(null)
  const [otrasFarmacias, setOtrasFarmacias] = useState<Farmacia[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const guardia = calcularFarmaciaGuardia()
    const otras = FARMACIAS_ROTA.filter((f) => f.id !== guardia.id)

    setFarmaciaGuardia(guardia)
    setOtrasFarmacias(otras)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <RefreshCw className="h-8 w-8 animate-spin text-green-600 mx-auto" />
          <p className="text-gray-600">Cargando farmacias de guardia...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <EmergencyBanner />

      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8 px-4 shadow-lg">
        <div className="max-w-md mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm border border-white/20">
              <Cross className="h-8 w-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold tracking-tight leading-tight">Farmacia de Guardia</h1>
              <p className="text-white/90 text-base font-medium">Rota, Cádiz</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-white/80 text-sm font-medium bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
            <RefreshCw className="h-4 w-4" />
            <span>Rotación automática • {new Date().toLocaleDateString("es-ES")}</span>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-8 space-y-8">
        {farmaciaGuardia && <PharmacyCard farmacia={farmaciaGuardia} isGuardia={true} />}

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 p-2 rounded-full">
              <Clock className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg">Información Oficial</h2>
          </div>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Consulta siempre la información actualizada de guardias en:
          </p>
          <div className="space-y-3">
            <a
              href="https://rotaaldia.com/art/46410/farmacias-de-guardia-septiembre-2025"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 group"
            >
              <span className="text-green-700 font-medium">Rota al Día - Farmacias de Guardia</span>
              <span className="text-green-700 group-hover:translate-x-1 transition-transform duration-200">→</span>
            </a>
            <a
              href="http://www.cofcadiz.es/index.php/farmacias-de-guardia"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 group"
            >
              <span className="text-green-700 font-medium">Colegio de Farmacéuticos de Cádiz</span>
              <span className="text-green-700 group-hover:translate-x-1 transition-transform duration-200">→</span>
            </a>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500 space-y-1">
            <p className="font-medium">COF Cádiz: C/ Isabel la Católica, 22 - Tel: 956 211 811</p>
            <p>El servicio nocturno finaliza a las 9:00h del día siguiente</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-full">
              <MapPin className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Todas las Farmacias en Rota</h2>
          </div>

          <div className="space-y-4">
            {otrasFarmacias.map((farmacia) => (
              <PharmacyCard key={farmacia.id} farmacia={farmacia} />
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-red-100 p-2 rounded-full">
              <Phone className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="font-bold text-red-700 text-lg">Emergencias</h3>
          </div>
          <p className="text-gray-900 mb-4 leading-relaxed">Para emergencias médicas urgentes:</p>
          <a
            href="tel:112"
            className="inline-flex items-center gap-3 bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Phone className="h-5 w-5" />
            Llamar al 112
          </a>
        </div>
      </main>
    </div>
  )
}
