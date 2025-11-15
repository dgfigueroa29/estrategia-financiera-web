import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, DollarSign, PieChart, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [investmentAmount, setInvestmentAmount] = useState(10000);
  const [monthlyReturn, setMonthlyReturn] = useState(0);

  // Calcular rendimiento estimado
  const calculateReturns = (amount: number) => {
    // Estimación: 8% anual para la cartera diversificada
    const annualReturn = amount * 0.08;
    const monthly = annualReturn / 12;
    setMonthlyReturn(monthly);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setInvestmentAmount(value);
    calculateReturns(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Estrategia de Ingresos Pasivos</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg p-8 text-white shadow-lg">
            <h2 className="text-4xl font-bold mb-4">Genera Ingresos Pasivos en Corto y Mediano Plazo</h2>
            <p className="text-lg mb-6 opacity-95">Una estrategia optimizada para invertir con bajo capital inicial, diversificando entre activos argentinos, internacionales y criptomonedas.</p>
            <div className="flex gap-4">
              <Button variant="secondary" size="lg">Comenzar Ahora</Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">Descargar Informe</Button>
            </div>
          </div>
        </section>

        {/* Calculadora de Inversión */}
        <section className="mb-16">
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-slate-50 border-b">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                Calculadora de Rendimiento Estimado
              </CardTitle>
              <CardDescription>Simula tu potencial de ganancia mensual</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Capital Inicial (ARS)</label>
                  <input
                    type="number"
                    value={investmentAmount}
                    onChange={handleAmountChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="10000"
                  />
                  <p className="text-xs text-slate-500 mt-2">*Estimación basada en 8% anual de rendimiento promedio</p>
                </div>
                <div className="flex flex-col justify-end">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                    <p className="text-sm text-slate-600 mb-1">Rendimiento Mensual Estimado</p>
                    <p className="text-3xl font-bold text-emerald-600">ARS {monthlyReturn.toFixed(2)}</p>
                    <p className="text-xs text-slate-500 mt-2">Sin contar dividendos ni ingresos de "Earn"</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Estrategia Principal */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Estrategia de Inversión a Corto Plazo</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Pilar 1 */}
            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-br from-blue-50 to-blue-100 border-b">
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg">Base Líquida</CardTitle>
                  <span className="text-2xl font-bold text-blue-600">40%</span>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Instrumento</h4>
                    <p className="text-sm text-slate-600">FCI Money Market</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Plataforma</h4>
                    <p className="text-sm text-slate-600">Balanz / Inviu</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Ventajas</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Liquidez inmediata (T+0)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Cero comisiones</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Rendimiento competitivo</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilar 2 */}
            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-br from-purple-50 to-purple-100 border-b">
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg">Cobertura</CardTitle>
                  <span className="text-2xl font-bold text-purple-600">40%</span>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Instrumentos</h4>
                    <p className="text-sm text-slate-600">CEDEARs (SPY, KO)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Plataforma</h4>
                    <p className="text-sm text-slate-600">Inviu</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Ventajas</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Protección contra devaluación</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Dividendos trimestrales</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Bajas comisiones (0.5%)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilar 3 */}
            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-br from-amber-50 to-amber-100 border-b">
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg">Potencial</CardTitle>
                  <span className="text-2xl font-bold text-amber-600">20%</span>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Instrumento</h4>
                    <p className="text-sm text-slate-600">Stablecoins (USDT)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Plataforma</h4>
                    <p className="text-sm text-slate-600">Binance</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Ventajas</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Rendimiento 6-15% APY</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Dolarización digital</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Retiro flexible</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tabs - Contenido Detallado */}
        <section className="mb-16">
          <Tabs defaultValue="dividendos" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-100">
              <TabsTrigger value="dividendos">Dividendos</TabsTrigger>
              <TabsTrigger value="transferencia">Transferencia Cripto</TabsTrigger>
              <TabsTrigger value="salida">Estrategia de Salida</TabsTrigger>
            </TabsList>

            {/* Tab 1: Dividendos */}
            <TabsContent value="dividendos" className="mt-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Ingresos Pasivos por Dividendos</CardTitle>
                  <CardDescription>Cómo funcionan los dividendos en CEDEARs</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-blue-600" />
                      ¿Qué son los dividendos?
                    </h4>
                    <p className="text-sm text-slate-700">Los dividendos son porciones de ganancias que las empresas distribuyen periódicamente a sus accionistas. Al invertir en CEDEARs de empresas como Coca-Cola (KO) o el ETF S&P 500 (SPY), tienes derecho a recibir estos pagos.</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4">Proceso de Cobro en Argentina</h4>
                    <div className="space-y-3">
                      {[
                        { step: 1, title: "Anuncio y Fecha de Corte", desc: "La empresa anuncia el dividendo. Debes poseer el CEDEAR antes de esta fecha." },
                        { step: 2, title: "Pago en Dólares", desc: "La empresa paga en dólares a la cuenta del banco custodio en el exterior." },
                        { step: 3, title: "Acreditación", desc: "El dinero se transfiere a tu cuenta comitente como dólares cable (tipo 7000)." },
                        { step: 4, title: "Conversión a MEP", desc: "Solicita a tu ALyC la conversión a Dólar MEP para disponer del dinero." },
                      ].map((item) => (
                        <div key={item.step} className="flex gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-semibold">
                            {item.step}
                          </div>
                          <div>
                            <h5 className="font-semibold text-slate-900">{item.title}</h5>
                            <p className="text-sm text-slate-600">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-2">Recomendación para Corto Plazo</h4>
                    <p className="text-sm text-slate-700">Se sugiere <strong>reinvertir los dividendos</strong> para acelerar el crecimiento del capital. Una vez pagadas las deudas, estos dividendos se pueden utilizar como flujo de caja regular.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 2: Transferencia Cripto */}
            <TabsContent value="transferencia" className="mt-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Transferencia de USDT a Binance</CardTitle>
                  <CardDescription>Guía paso a paso para mover stablecoins</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                      CRÍTICO: Selecciona la Red Correcta
                    </h4>
                    <p className="text-sm text-slate-700">La red debe ser la <strong>MISMA</strong> en el exchange de origen y en Binance. La red recomendada es <strong>TRC20 (Tron)</strong> por su bajo costo y velocidad.</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4">Pasos para la Transferencia</h4>
                    <div className="space-y-4">
                      {[
                        { step: 1, title: "Obtener Dirección en Binance", steps: ["Ingresa a tu cuenta de Binance", "Ve a Billetera → Depositar", "Elige USDT y selecciona Red TRC20", "Copia la dirección de depósito"] },
                        { step: 2, title: "Enviar desde Exchange Local", steps: ["Ingresa a tu exchange local (Lemon, Belo)", "Ve a Enviar/Retirar criptomonedas", "Pega la dirección de Binance", "Selecciona Red TRC20 y confirma"] },
                        { step: 3, title: "Confirmar la Llegada", steps: ["Espera 5-10 minutos", "Verifica en tu Billetera Spot de Binance", "Los USDT aparecerán automáticamente"] },
                      ].map((item) => (
                        <div key={item.step} className="border border-slate-200 rounded-lg p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-semibold">
                              {item.step}
                            </div>
                            <h5 className="font-semibold text-slate-900">{item.title}</h5>
                          </div>
                          <ul className="space-y-2 ml-11">
                            {item.steps.map((s, i) => (
                              <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                                <ArrowRight className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-2">Consejo de Seguridad</h4>
                    <p className="text-sm text-slate-700">Para tu primera transferencia, envía un monto mínimo (ej. 10 USDT) para verificar que todo funcione correctamente. Una vez confirmada, puedes enviar el monto restante.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 3: Estrategia de Salida */}
            <TabsContent value="salida" className="mt-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Estrategia de Salida y Toma de Ganancias</CardTitle>
                  <CardDescription>Cómo liquidar tus inversiones para pagar deudas</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4">Priorización de Liquidación (Orden de Venta)</h4>
                    <div className="space-y-3">
                      {[
                        { priority: "1ra", asset: "FCI Money Market", reason: "Máxima liquidez (T+0) y cero comisiones", color: "blue" },
                        { priority: "2da", asset: "Stablecoins (USDT)", reason: "Liquidez rápida y dolarizada, bajo costo", color: "purple" },
                        { priority: "3ra", asset: "CEDEARs (SPY, KO)", reason: "Menor liquidez (T+2) y comisión 0.5%", color: "amber" },
                      ].map((item) => {
                        const colors = {
                          blue: "bg-blue-50 border-blue-200",
                          purple: "bg-purple-50 border-purple-200",
                          amber: "bg-amber-50 border-amber-200",
                        };
                        return (
                          <div key={item.priority} className={`border rounded-lg p-4 ${colors[item.color as keyof typeof colors]}`}>
                            <div className="flex items-start gap-4">
                              <div className="text-2xl font-bold text-slate-900 min-w-fit">{item.priority} Prioridad</div>
                              <div>
                                <h5 className="font-semibold text-slate-900">{item.asset}</h5>
                                <p className="text-sm text-slate-600">{item.reason}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-3">Transición al Objetivo de Largo Plazo</h4>
                    <p className="text-sm text-slate-700 mb-3">Una vez pagada la deuda, el capital restante se reorienta al nuevo objetivo: ahorro para el crédito hipotecario.</p>
                    <ul className="text-sm text-slate-600 space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Aumentar exposición a CEDEARs:</strong> Mayor horizonte permite más riesgo</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Mantener Stablecoins:</strong> Continuar generando ingresos pasivos en dólares</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Reducir FCI:</strong> Menor necesidad de liquidez inmediata</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* CTA Final */}
        <section className="mb-16">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-slate-900 to-slate-800 text-white">
            <CardContent className="pt-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">¿Listo para Comenzar?</h3>
                <p className="text-lg opacity-90 mb-6">Descarga el informe completo y la plantilla de seguimiento automatizada</p>
                <div className="flex gap-4 justify-center">
                  <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">Descargar Informe PDF</Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Ver Plantilla Google Sheets</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-20">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Sobre Esta Estrategia</h4>
              <p className="text-sm text-slate-400">Una guía completa para generar ingresos pasivos con bajo capital inicial, optimizando costos y maximizando rendimientos.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Documentos</h4>
              <ul className="text-sm text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-white transition">Informe Completo</a></li>
                <li><a href="#" className="hover:text-white transition">Plantilla de Seguimiento</a></li>
                <li><a href="#" className="hover:text-white transition">Guía de Dividendos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Disclaimer</h4>
              <p className="text-xs text-slate-400">Esta información es educativa. No es asesoramiento financiero. Consulta con un profesional antes de invertir.</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>© 2025 Estrategia de Ingresos Pasivos. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
