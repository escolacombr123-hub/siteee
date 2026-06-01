#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Validador do Sistema de Avisos
Paróquia Sagrada Família — Lucélia/SP

Execute este script para validar se tudo foi instalado corretamente.
"""

import os
import json
from pathlib import Path

class ValidadorSistemaAvisos:
    def __init__(self, base_path):
        self.base_path = Path(base_path)
        self.erros = []
        self.avisos = []
        self.sucessos = []
    
    def validar(self):
        print("\n" + "="*60)
        print("🔍 VALIDAÇÃO DO SISTEMA DE AVISOS")
        print("Paróquia Sagrada Família — Lucélia/SP")
        print("="*60 + "\n")
        
        self._verificar_estrutura()
        self._verificar_arquivos()
        self._verificar_scripts()
        self._verificar_css()
        
        self._exibir_resultado()
    
    def _verificar_estrutura(self):
        print("📁 Verificando estrutura de pastas...\n")
        
        pastas = [
            ('admin', 'Painel admin'),
            ('js', 'Scripts JavaScript'),
            ('css', 'Estilos CSS'),
            ('assets', 'Recursos'),
        ]
        
        for pasta, descricao in pastas:
            caminho = self.base_path / pasta
            if caminho.exists():
                self.sucessos.append(f"✓ Pasta '{pasta}' — {descricao}")
                print(f"  ✓ {pasta}/")
            else:
                self.erros.append(f"✗ Pasta '{pasta}' não encontrada")
                print(f"  ✗ {pasta}/ — FALTA!")
    
    def _verificar_arquivos(self):
        print("\n📄 Verificando arquivos criados...\n")
        
        arquivos = [
            ('admin/index.html', 'Interface do painel admin'),
            ('admin/admin.js', 'Lógica do painel'),
            ('admin/admin.css', 'Estilos do painel'),
            ('admin/README.md', 'Guia de uso'),
            ('js/avisos-manager.js', 'Gerenciador de dados'),
            ('js/avisos-renderizador.js', 'Renderizador de avisos'),
            ('css/style-avisos.css', 'Estilos dos avisos'),
            ('SISTEMA_AVISOS.md', 'Documentação do sistema'),
        ]
        
        for arquivo, descricao in arquivos:
            caminho = self.base_path / arquivo
            if caminho.exists():
                tamanho = caminho.stat().st_size / 1024  # KB
                self.sucessos.append(f"✓ {arquivo} ({tamanho:.1f}KB) — {descricao}")
                print(f"  ✓ {arquivo}")
            else:
                self.erros.append(f"✗ {arquivo} não encontrado")
                print(f"  ✗ {arquivo} — FALTA!")
    
    def _verificar_scripts(self):
        print("\n🔧 Verificando integração de scripts...\n")
        
        noticias_path = self.base_path / 'noticias.html'
        if noticias_path.exists():
            with open(noticias_path, 'r', encoding='utf-8') as f:
                conteudo = f.read()
            
            scripts = [
                ('js/avisos-manager.js', 'Gerenciador'),
                ('js/avisos-renderizador.js', 'Renderizador'),
            ]
            
            for script, nome in scripts:
                if script in conteudo:
                    self.sucessos.append(f"✓ Script '{nome}' integrado em noticias.html")
                    print(f"  ✓ {nome} integrado")
                else:
                    self.erros.append(f"✗ Script '{nome}' não integrado")
                    print(f"  ✗ {nome} — NÃO INTEGRADO!")
            
            # Verificar se tem CSS
            if 'css/style-avisos.css' in conteudo:
                self.sucessos.append("✓ CSS dos avisos integrado")
                print(f"  ✓ CSS integrado")
            else:
                self.erros.append("✗ CSS dos avisos não integrado")
                print(f"  ✗ CSS — NÃO INTEGRADO!")
    
    def _verificar_css(self):
        print("\n🎨 Verificando estilos...\n")
        
        css_path = self.base_path / 'css' / 'style-avisos.css'
        if css_path.exists():
            with open(css_path, 'r', encoding='utf-8') as f:
                conteudo = f.read()
            
            classes = ['.avisos-section', '#avisosContainer', '.aviso-item', '.aviso-content']
            
            for classe in classes:
                if classe in conteudo:
                    print(f"  ✓ {classe}")
                else:
                    self.avisos.append(f"⚠ Classe {classe} não encontrada em style-avisos.css")
                    print(f"  ⚠ {classe} — NÃO ENCONTRADA")
    
    def _exibir_resultado(self):
        print("\n" + "="*60)
        print("📊 RESULTADO DA VALIDAÇÃO")
        print("="*60 + "\n")
        
        print(f"✓ Sucessos: {len(self.sucessos)}")
        print(f"⚠ Avisos: {len(self.avisos)}")
        print(f"✗ Erros: {len(self.erros)}")
        
        if self.erros:
            print("\n❌ ERROS ENCONTRADOS:")
            for erro in self.erros:
                print(f"  {erro}")
        
        if self.avisos:
            print("\n⚠️ AVISOS:")
            for aviso in self.avisos:
                print(f"  {aviso}")
        
        if not self.erros:
            print("\n✅ TUDO VALIDADO COM SUCESSO!")
            print("\n🚀 Próximos passos:")
            print("  1. Abra o painel admin: admin/index.html")
            print("  2. Crie seu primeiro aviso")
            print("  3. Acesse noticias.html para ver o aviso publicado")
            print("  4. Leia admin/README.md para mais detalhes")
        else:
            print("\n❌ CORREÇÕES NECESSÁRIAS!")
            print("Verifique os erros acima antes de usar o sistema.")
        
        print("\n" + "="*60 + "\n")


def main():
    # Detectar diretório base
    base_path = Path(__file__).parent.absolute()
    
    validador = ValidadorSistemaAvisos(base_path)
    validador.validar()


if __name__ == '__main__':
    main()
