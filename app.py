import csv
import os
from datetime import datetime
from pathlib import Path
from flask import Flask, jsonify, render_template, render_template_string, request

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent
CSV_PATH = BASE_DIR / "confirmacoes.csv"
CSV_HEADERS = [
    "Data/Hora",
    "Nome Completo",
    "Telefone",
    "Vai Comparecer",
    "Qtd Acompanhantes",
    "Nomes Acompanhantes",
    "Observacoes",
]


def garantir_csv() -> None:
    """Garante que o arquivo confirmacoes.csv exista com cabeçalho UTF-8."""
    if not CSV_PATH.exists():
        with open(CSV_PATH, mode="w", newline="", encoding="utf-8-sig") as f:
            writer = csv.writer(f)
            writer.writerow(CSV_HEADERS)


garantir_csv()


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/confirmar", methods=["POST"])
def confirmar():
    dados = request.get_json(silent=True) or {}

    nome = (dados.get("nome") or "").strip()
    telefone = (dados.get("telefone") or "").strip()
    comparecer = (dados.get("comparecer") or "").strip()
    observacoes = (dados.get("observacoes") or "").strip()

    if not nome:
        return jsonify({"ok": False, "mensagem": "Por favor, informe seu nome completo."}), 400

    if comparecer not in ("Sim", "Não"):
        return jsonify({"ok": False, "mensagem": "Selecione se você poderá comparecer."}), 400

    if comparecer == "Sim":
        try:
            qtd_acompanhantes = int(dados.get("qtd_acompanhantes", 0))
        except (TypeError, ValueError):
            qtd_acompanhantes = 0
        qtd_acompanhantes = max(0, min(4, qtd_acompanhantes))

        nomes_lista = dados.get("nomes_acompanhantes") or []
        if isinstance(nomes_lista, list):
            nomes_limpos = [str(n).strip() for n in nomes_lista if str(n).strip()]
        else:
            nomes_limpos = [str(nomes_lista).strip()] if str(nomes_lista).strip() else []
        nomes_acompanhantes = ", ".join(nomes_limpos[:qtd_acompanhantes])
    else:
        qtd_acompanhantes = 0
        nomes_acompanhantes = ""

    agora = datetime.now().strftime("%d/%m/%Y %H:%M:%S")

    garantir_csv()
    with open(CSV_PATH, mode="a", newline="", encoding="utf-8-sig") as f:
        writer = csv.writer(f)
        writer.writerow([
            agora,
            nome,
            telefone,
            comparecer,
            qtd_acompanhantes,
            nomes_acompanhantes,
            observacoes,
        ])

    if comparecer == "Sim":
        msg = f"Presença confirmada com alegria, {nome}! Nos vemos no grande dia."
    else:
        msg = f"Agradecemos por avisar, {nome}. Sentiremos sua falta, mas agradecemos o carinho!"

    return jsonify({"ok": True, "mensagem": msg}), 200


PAINEL_HTML = """<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Painel RSVP — Lista de Confirmações</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --oliva: #4f5d42;
      --oliva-escuro: #3a4530;
      --fundo: #f5f7f3;
      --branco: #ffffff;
      --texto: #2a3123;
      --borda: #dce2d5;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Montserrat', sans-serif;
      background: var(--fundo);
      color: var(--texto);
      padding: 24px 16px 48px;
      line-height: 1.5;
    }
    .container { max-width: 1100px; margin: 0 auto; }
    header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--borda);
    }
    h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2rem;
      color: var(--oliva-escuro);
    }
    .btn-voltar {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 0 18px;
      background: var(--oliva);
      color: var(--branco);
      text-decoration: none;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 500;
    }
    .btn-voltar:hover { background: var(--oliva-escuro); }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 16px;
      margin-bottom: 28px;
    }
    .card {
      background: var(--branco);
      border: 1px solid var(--borda);
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 4px 14px rgba(58, 69, 48, 0.06);
    }
    .card-label {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #5c6850;
      margin-bottom: 6px;
    }
    .card-value {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2.3rem;
      font-weight: 700;
      color: var(--oliva-escuro);
    }
    .table-wrap {
      background: var(--branco);
      border: 1px solid var(--borda);
      border-radius: 12px;
      overflow-x: auto;
      box-shadow: 0 4px 14px rgba(58, 69, 48, 0.06);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 720px;
      font-size: 0.9rem;
    }
    th, td {
      padding: 13px 14px;
      text-align: left;
      border-bottom: 1px solid var(--borda);
      vertical-align: top;
    }
    th {
      background: var(--oliva);
      color: var(--branco);
      font-weight: 600;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #fafcf8; }
    .badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
    }
    .badge-sim { background: #e3ecd9; color: #2f4222; }
    .badge-nao { background: #f3e2e2; color: #7a2e2e; }
    .empty {
      padding: 36px;
      text-align: center;
      color: #6b7760;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Lista de Confirmações (RSVP)</h1>
      <a href="/" class="btn-voltar">Voltar ao Convite</a>
    </header>

    <section class="cards">
      <div class="card">
        <div class="card-label">Total de Respostas</div>
        <div class="card-value">{{ total_respostas }}</div>
      </div>
      <div class="card">
        <div class="card-label">Famílias Confirmadas</div>
        <div class="card-value">{{ familias_confirmadas }}</div>
      </div>
      <div class="card">
        <div class="card-label">Total de Pessoas</div>
        <div class="card-value">{{ total_pessoas }}</div>
      </div>
    </section>

    <section class="table-wrap">
      {% if registros %}
      <table>
        <thead>
          <tr>
            <th>Data/Hora</th>
            <th>Nome Completo</th>
            <th>Telefone</th>
            <th>Presença</th>
            <th>Acomp.</th>
            <th>Nomes dos Acompanhantes</th>
            <th>Observações</th>
          </tr>
        </thead>
        <tbody>
          {% for r in registros %}
          <tr>
            <td>{{ r['Data/Hora'] }}</td>
            <td><strong>{{ r['Nome Completo'] }}</strong></td>
            <td>{{ r['Telefone'] or '—' }}</td>
            <td>
              {% if r['Vai Comparecer'] == 'Sim' %}
                <span class="badge badge-sim">Sim</span>
              {% else %}
                <span class="badge badge-nao">Não</span>
              {% endif %}
            </td>
            <td>{{ r['Qtd Acompanhantes'] }}</td>
            <td>{{ r['Nomes Acompanhantes'] or '—' }}</td>
            <td>{{ r['Observacoes'] or '—' }}</td>
          </tr>
          {% endfor %}
        </tbody>
      </table>
      {% else %}
      <div class="empty">Nenhuma confirmação registrada até o momento.</div>
      {% endif %}
    </section>
  </div>
</body>
</html>
"""


@app.route("/lista")
def lista():
    senha_esperada = os.environ.get("PAINEL_SENHA", "noivos2027")
    senha_informada = request.args.get("senha", "")

    if senha_informada != senha_esperada:
        return (
            "<h2>Acesso restrito</h2><p>Informe a senha correta no parâmetro <code>?senha=...</code>.</p>",
            403,
        )

    garantir_csv()
    registros = []
    with open(CSV_PATH, mode="r", newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        for row in reader:
            registros.append(row)

    total_respostas = len(registros)
    familias_confirmadas = sum(1 for r in registros if r.get("Vai Comparecer") == "Sim")
    total_pessoas = 0
    for r in registros:
        if r.get("Vai Comparecer") == "Sim":
            try:
                acomp = int(r.get("Qtd Acompanhantes") or 0)
            except ValueError:
                acomp = 0
            total_pessoas += 1 + acomp

    registros.reverse()

    return render_template_string(
        PAINEL_HTML,
        registros=registros,
        total_respostas=total_respostas,
        familias_confirmadas=familias_confirmadas,
        total_pessoas=total_pessoas,
    )


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
