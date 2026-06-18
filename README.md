# AquaPura — Website Institucional

Site empresarial para empresa de entrega de água em galões.  
Desenvolvido por **INVICTUS** (Sabo Carlos Alberto)

## Stack

- **HTML5** semântico com ARIA completo
- **CSS3** com custom properties (design tokens)
- **Vanilla JS** modular (sem dependências)
- **Tailwind CDN** removido — CSS próprio 100% customizado

## Estrutura

```
aquapura/
├── index.html          # Markup semântico principal
├── css/
│   ├── tokens.css      # Design tokens (cores, tipografia, espaçamento)
│   ├── base.css        # Reset + estilos globais
│   ├── components.css  # Componentes reutilizáveis (btn, card, form…)
│   └── layout.css      # Navbar, Hero, Sections, Footer + animações
└── js/
    ├── nav.js          # Scroll navbar + drawer mobile com focus trap
    ├── reveal.js       # Scroll reveal com IntersectionObserver
    └── form.js         # Validação de formulário com ARIA live regions
```

## Funcionalidades

- ✅ Navbar sticky com scroll state (transparente → sólida)
- ✅ Mobile drawer com focus trap + Escape key
- ✅ Scroll reveal animado (respeita prefers-reduced-motion)
- ✅ Formulário com validação inline acessível
- ✅ WhatsApp FAB
- ✅ Skip link para acessibilidade
- ✅ Semântica HTML correcta (landmarks, ARIA, roles)
- ✅ CSS custom properties — theming centralizado
- ✅ Responsive mobile-first
- ✅ Performance — zero dependências JS externas

## Personalização

Edite `css/tokens.css` para alterar cores, tipografia e espaçamento sem tocar em mais nada.

## Deploy

```bash
# GitHub Pages
git push origin main
# Activar GitHub Pages → Settings → Pages → Branch: main
```
