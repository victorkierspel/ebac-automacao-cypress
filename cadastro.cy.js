// Massa de Dados Fake - Em QA "Massa de Dados fakes" é simplesmente uma quantidade de dados falsos para testar um sistema real.

/// <reference types="cypress" />

describe('Funcionalidade: Cadastro no Hub de Leitura', () => {
    
    beforeEach(() => {
        
        cy.visit('register.html')
    })

    it('Deve realizar um cadastro com sucesso', () => {
        
        let email = `teste${Date.now()}@teste.com`

        cy.get('#name').type('Victor Fernandes')
        cy.get('#email').type(email)
        cy.get('#phone').type('1140568826')
        cy.get('#password').type('Teste123')
        cy.get('#confirm-password').type('Teste123')
        cy.get('#terms-agreement').click()
        cy.get('#register-btn').click()
        //Resultado Esperado
        cy.url().should('include', 'dashboard')
       
       




      })
})
