# MV Ternos - Landing Page

## Overview
Landing page profissional para MV Ternos, uma alfaiataria masculina com 5 anos de experiência no mercado. A página é focada em conversão via WhatsApp, apresentando ternos e coletes de alta qualidade com design elegante e sofisticado inspirado em lojas de luxo.

## Recent Changes
- **Data de Criação**: 11/11/2025
- Implementação completa da landing page com design dark/elegante
- Configuração de design tokens (cores escuras, tipografia Playfair Display + Montserrat)
- Todas as seções integradas com imagens e vídeos externos
- Sistema de navegação smooth scroll
- Integração WhatsApp em todos os CTAs

## Project Architecture

### Frontend (React + TypeScript)
- **Design System**: 
  - Cores: Dark theme com verde WhatsApp (#25D366) como cor primária
  - Tipografia: Playfair Display (serif) para títulos, Montserrat (sans-serif) para corpo
  - Componentes: Shadcn UI com customizações
  
- **Páginas**:
  - `Home.tsx`: Página principal com todas as seções

- **Seções Principais**:
  1. **Navegação**: Header fixo com logo, menu e botão WhatsApp
  2. **Hero Carousel**: Carrossel automático com 4 imagens destacadas
  3. **Apresentação da Loja**: Vídeo aéreo e interno + descrição
  4. **Ternos**: Vídeo apresentação + galeria com 6 produtos
  5. **Coletes**: Vídeo apresentação + galeria com 3 produtos
  6. **Tabelas de Medidas**: Guias visuais para ternos e coletes
  7. **Sobre**: História da empresa (5 anos) + estatísticas
  8. **Footer**: Informações de contato e redes sociais
  9. **Botão Flutuante**: WhatsApp sempre visível

### Assets Externos
Todas as imagens e vídeos são carregados de URLs externas (idoxegq.sufydely.com):
- 9 imagens de produtos (6 ternos + 3 coletes)
- 3 vídeos (loja, ternos, coletes)
- 2 tabelas de medidas
- Logo e foto da loja

### WhatsApp Integration
- Número: +55 35 98433-3493
- Mensagem padrão: "Tenho interesse nesse produto: [Nome do Produto]"
- Botões em: Navegação, Hero, cards de produtos, seções, footer, botão flutuante

## Features
- ✅ Design responsivo (mobile, tablet, desktop)
- ✅ Carrossel automático com controles manuais
- ✅ Navegação smooth scroll
- ✅ Cards de produtos com hover effects elegantes
- ✅ Integração completa com WhatsApp
- ✅ Vídeos de apresentação
- ✅ Tabelas de medidas visuais
- ✅ Botão flutuante com animação pulse
- ✅ Header com efeito de backdrop blur ao scroll
- ✅ SEO otimizado (meta tags, Open Graph)

## Tech Stack
- React 18
- TypeScript
- Tailwind CSS
- Shadcn UI
- Wouter (routing)
- Lucide React (icons)
- Express (backend - serve frontend)

## Design Guidelines
Seguindo design_guidelines.md:
- Paleta dark com acentos em verde WhatsApp
- Espaçamento consistente (sistema 4/6/8/12/16/24)
- Typography hierarchy clara
- Componentes Shadcn customizados
- Micro-interações suaves
- Foco em conversão WhatsApp
