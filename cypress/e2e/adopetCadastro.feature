  Feature: Sistema de cadastro - Adopet

  Background:
    Given que entro no site do Adopet
  
  Scenario: Preencher cadastro corretamente para cadastrar um novo usuário
    When Clico no botão cadastrar
    And Preencho os campos da tela de cadastro corretamente
    Then Clico no botão cadastrar na tela de cadastro

#Cenarios negativos 
  Scenario: Cadastrar usuario sem preencher os campos
    When Clico no botão cadastrar
    And Clico no botão cadastrar na tela de cadastro
    Then Sistema exibe mensagem de erro "É necessário informar um endereço de email"
    And Sistema exibe mensagem de erro "Crie uma senha"
    And Sistema exibe mensagem de erro "Repita a senha criada acima"

  Scenario: Preencher cadastro sem os requitos de senha do sistema
    When Clico no botão cadastrar
    And Preencho o campo senha sem letra maiúscula, sem números e com 5 caracteres
    And Clico no botão cadastrar na tela de cadastro
    Then Sistema exibe mensagem de erro "A senha deve conter pelo menos uma letra maiúscula, um número e ter entre 6 e 15 caracteres"

  Scenario: Preencher cadastro com senhas diferentes
    When Clico no botão cadastrar
    And Preencho os campos da tela de cadastro com os campos de senha diferentes
    And Clico no botão cadastrar na tela de cadastro
    Then Sistema exibe mensagem de erro "As senhas não batem"