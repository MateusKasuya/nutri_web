import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DietaPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dieta</h1>
        <p className="text-muted-foreground">
          Plano alimentar e controle de macros.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Em construção</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Esta seção será implementada na Fase 2 do plano. Por enquanto, foque
          em registrar suas medidas em <strong>Medidas</strong>.
        </CardContent>
      </Card>
    </div>
  );
}
