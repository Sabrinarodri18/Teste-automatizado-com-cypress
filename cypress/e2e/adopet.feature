Feature: Sistema de adoção de PET - Adopet

  Background:
    Given que entro no site do Adopet

  Scenario: Entrar na página principal do Adopet e clicar no botão 'Ver pets disponíveis para adoção'
    When Verifico se estou na página principal do adopet
    And Clico no botão ver pets disponiveis
    Then Verifico se o sistema entrou na home

  Scenario: Testar os botões do header do Adopet sem estar logado
    When Clico no icone de mensagem no header
    And Verifico se entrou na página de login
    And Clico no botão de casa no header
    Then Verifico se estou na página principal do adopet

  Scenario: Verificar mensagens de texto na página principal do Adopet
    When Verifico se o texto "Adotar pode mudar uma vida. Que tal buscar seu novo melhor amigo hoje? Vem com a gente!" está presente no html
    Then Verifico se o texto "Quem ama adota!" está presente no html

  Scenario: Entrar na página de login do Adopet
    When Clico no botão de login
    Then Verifico se entrou na página de login