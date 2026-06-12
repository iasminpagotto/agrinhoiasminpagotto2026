# Design System — Agrinho

Um design system simples e profissional para a Linha do Tempo Interativa.

---

## 1. Paleta de Cores

### Cores Primárias

| Nome | Hex | Uso | RGB |
|------|-----|-----|-----|
| **Verde Primário** | `#17a05a` | Destaques, CTAs, ícones principais | rgb(23, 160, 90) |
| **Verde Escuro** | `#0d6d3f` | Links, hovers, textos secundários | rgb(13, 109, 63) |
| **Neutro Claro** | `#f6f5f2` | Fundo geral, superfícies | rgb(246, 245, 242) |
| **Texto Principal** | `#1e2a2b` | Headings, corpo de texto (alto contraste) | rgb(30, 42, 43) |
| **Texto Muted** | `#6b6f72` | Textos secundários, labels | rgb(107, 111, 114) |

### Cores por Fase (Acentos Contextuais)

| Fase | Cor | Hex | Background |
|------|-----|-----|-----------|
| **Fase 1 — Agricultura Tradicional** | Sépia | `#a66f3d` | `#efe3d6` |
| **Fase 2 — Revolução Verde** | Cinza Frio | `#717a86` | `#eef2f5` |
| **Fase 3 — Futuro Sustentável** | Verde Vibrante | `#17a05a` | `#e8f9ec` |

---

## 2. Tipografia

### Famílias de Fonte

- **Títulos & Headings:** `Sora` (600, 700 weight) — contemporânea, amigável, ótima hierarquia
- **Corpo & Descrições:** `Inter` (400, 500, 600, 700 weight) — geométrica moderna, excelente legibilidade

Ambas importadas do **Google Fonts**.

### Escala de Tamanhos

| Variável CSS | Tamanho | Uso |
|--------------|---------|-----|
| `--font-size-xs` | 0.75rem (12px) | Labels, hints, captions |
| `--font-size-sm` | 0.875rem (14px) | Body small, datas da timeline |
| `--font-size-base` | 1rem (16px) | Body default |
| `--font-size-lg` | 1.125rem (18px) | Lead, subtítulos |
| `--font-size-xl` | 1.25rem (20px) | Subheadings |
| `--font-size-2xl` | 1.6rem (26px) | Main heading (h1) |
| `--font-size-3xl` | 2rem (32px) | Hero title |

### Pesos de Fonte

| Variável CSS | Peso | Uso |
|--------------|------|-----|
| `--font-weight-regular` | 400 | Corpo de texto |
| `--font-weight-medium` | 500 | Ênfases leves |
| `--font-weight-semibold` | 600 | Subheadings, labels |
| `--font-weight-bold` | 700 | Headings principais |

---

## 3. Espaçamento (Spacing Scale)

| Variável CSS | Valor | Pixels |
|--------------|-------|--------|
| `--spacing-xs` | 0.25rem | 4px |
| `--spacing-sm` | 0.5rem | 8px |
| `--spacing-md` | 1rem | 16px |
| `--spacing-lg` | 1.5rem | 24px |
| `--spacing-xl` | 2rem | 32px |
| `--spacing-2xl` | 2.5rem | 40px |

---

## 4. Sombras (Depth & Elevation)

| Variável CSS | Valor | Uso |
|--------------|-------|-----|
| `--shadow-sm` | `0 2px 6px rgba(20, 30, 40, 0.06)` | Hover sutil, ícones |
| `--shadow-md` | `0 8px 20px rgba(20, 30, 40, 0.08)` | Cards padrão, buttons |
| `--shadow-lg` | `0 14px 30px rgba(20, 30, 40, 0.12)` | Hover cards, modals |

---

## 5. Transições & Animações

| Variável CSS | Valor | Uso |
|--------------|-------|-----|
| `--transition-fast` | `0.2s ease-out` | Hovers rápidos, foco |
| `--transition-base` | `0.6s cubic-bezier(0.2, 0.9, 0.2, 1)` | Animações principais (timeline) |

---

## 6. Como Usar no CSS

Todas as variáveis estão definidas em `:root` no `style.css`. Use assim:

```css
/* Exemplos */
.meu-card {
  background: var(--color-neutral-light);
  color: var(--color-text-primary);
  padding: var(--spacing-lg);
  border-radius: 12px;
  box-shadow: var(--shadow-md);
  font-family: var(--font-secondary);
  font-size: var(--font-size-base);
  transition: box-shadow var(--transition-fast);
}

.meu-card:hover {
  box-shadow: var(--shadow-lg);
}

.meu-titulo {
  font-family: var(--font-primary);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}
```

---

## 7. Princípios de Design

1. **Clareza**: Use a paleta com propósito. Verde para ações primárias, cinza para informações secundárias.
2. **Hierarquia**: Combine tamanhos, pesos e cores para guiar a atenção do usuário.
3. **Espaçamento**: Use a escala para criar ritmo visual consistente.
4. **Acessibilidade**: Contraste mínimo 4.5:1 para textos. Suporte a `prefers-reduced-motion`.
5. **Consistência**: Reutilize variáveis em vez de hard-code valores.

---

## 8. Extensões Futuras

- Adicionar escala de espaçamento para layouts grid/flex
- Criar variáveis para `border-radius` padronizado
- Incluir états de loading, sucesso, erro, aviso

---

## Contato & Dúvidas

Se precisar ajustar cores, fontes ou espaçamento, todas as mudanças devem ser feitas nas variáveis `:root` do `style.css` para manter consistência global.
