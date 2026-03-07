Feature: Sistema de adoção de PET - Adopet

  Background:
    Given que entro no site do Adopet

  Scenario: Entrar na página principal do Adopet e clicar no botão 'Ver pets disponíveis para adoção'
    When Verifico se estou na página principal do Adopet
    And Clico no botão ver pets disponiveis
    Then Verifico se o sistema entrou na home

  Scenario: Testar os botões do header do Adopet sem estar logado
    When Clico no icone de mensagem no header
    And Verifico se entrou na página de login
    And Clico no botão de casa no header
    Then Verifico se estou na página principal do Adopet

  Scenario: Visito a pagina de login do Adopet
    When Clico no botão de login
    Then Verifico se entrou na página de login

  Scenario: Entrar no site do petshop e cadastrar usuário
    When Clico no botão cadastrar
    And Preencho os campos da tela de cadastro
    Then Clico no botão cadastrar na tela de cadastro

  Scenario: Preencher cadastro sem os requitos de senha do sistema
    When Clico no botão cadastrar
    And Preencho os campos da tela de cadastro sem uma letra maiúscula, sem um número e com 5 caracteres
    And Clico no botão cadastrar na tela de cadastro
    Then Sistema mostra mensagem de erro "A senha deve conter pelo menos uma letra maiúscula, um número e ter entre 6 e 15 caracteres"

  Scenario: Verificar se o site aceita senhas diferentes no cadastro
    When Clico no botão cadastrar
    And Preencho os campos da tela de cadastro com os campos de senha diferentes
    And Clico no botão cadastrar na tela de cadastro
    Then Sistema mostra mensagem de erro "As senhas não batem"




