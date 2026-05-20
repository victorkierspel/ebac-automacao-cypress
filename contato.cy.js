describe('template spec', () => {
  //Todo teste abaixo é um cenário positivo
  /// <reference types="cypress" />
  
  it('passes', () => {
    
    cy.visit('http://localhost:3000/index.html')
    cy.get('#name').type ('Victor')
    cy.get('[name="email"]').type('victor@teste.ebac')
    cy.get('[name="subject"]').select ('Parcerias')
    cy.get('[name="message"]').type ('Mensagem de teste')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should ('exist') 
   
  });
//Todo teste abaixo é um cenário negativo
it('Deve validar mensagem de erro sem preencher nome', () => {
  cy.visit('http://localhost:3000/index.html')

  cy.get('#name').clear()
  cy.get('[name="email"]').type('victor@teste.ebac')
  cy.get('[name="subject"]').select('Parcerias')
  cy.get('[name="message"]').type('Mensagem de teste')

  cy.get('#btn-submit').click()

  cy.get('#alert-container').should('exist')
  cy.get('#alert-container')
    .should('contain', 'Por favor preencha o campo Nome')
})

it('Deve validar mensagem de erro sem preencher email', () => {
cy.visit('http://localhost:3000/index.html')
    cy.get('#name').type ('Victor')
    cy.get('[name="email"]').clear()
    cy.get('[name="subject"]').select ('Parcerias')
    cy.get('[name="message"]').type ('Mensagem de teste')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should ('exist') 
    cy.get('#alert-container').should ('contain', 'Por favor preencha o campo E-mail')


});

it('Deve validar mensagem de erro sem selecionar o  assunto', () => {
   cy.visit('http://localhost:3000/index.html')
    cy.get('#name').type ('Victor')
    cy.get('[name="email"]').type ('victor@teste.com')
    //cy.get('[name="subject"]').clear()
    cy.get('[name="message"]').type ('Mensagem de teste')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should ('exist') 
    cy.get('#alert-container').should ('contain', 'Por favor preencha o campo Assunto')



});

it('Deve validar mensagem de erro sem preencher a mensagem', () => {
    cy.visit('http://localhost:3000/index.html')
    cy.get('#name').type ('Victor')
    cy.get('[name="email"]').type ('victor@teste.com')
    cy.get('[name="subject"]').select ('Parcerias')
    cy.get('[name="message"]').clear()
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should ('exist') 
    cy.get('#alert-container').should ('contain', 'Por favor, escreva a sua mensagem')


});








});



//Massa de Dados Fake - Em QA "Massa de Dados fakes" é simplesmente uma quantidade de dados falsos para testar um sistema real.


