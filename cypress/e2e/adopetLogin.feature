Feature: Sistema de login - Adopet

    Background:
        Given que entro no site do Adopet

    Scenario: Fazer login no site do Adopet
        When Clico no botão de login
        And Preencho os campos de login corretamente
        Then Clico no botão entrar

    Scenario: Ir para página de login pelo ícone de mensagem no header e preencher os campos corretamente
        When Clico no icone de mensagem no header
        And Verifico se entrou na página de login
        And Preencho os campos de login corretamente
        Then Clico no botão entrar

    ##Cenarios negativos
    Scenario: Preencher os campos de login incorretamente e mostrar mensagem de erro ao usuário
        When Clico no botão de login
        And Preencho os campos de login incorretamente
        And Clico no botão entrar
        Then Sistema exibe mensagem de erro
