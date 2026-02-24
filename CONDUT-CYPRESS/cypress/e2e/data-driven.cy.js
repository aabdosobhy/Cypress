/// <reference types="cypress" />

const testData = [
    { username: '12', errormessage: 'username is too short (minimum is 3 characters)', errorISDisplayed: true },
    { username: '123', errormessage: 'username', errorISDisplayed: false },
    { username: '12345678901234567890', errormessage: 'username', errorISDisplayed: false },
    { username: '123456789012345678901', errormessage: 'username is too long (maximum is 20 characters)', errorISDisplayed: true }
]
testData.forEach(data => {
    it(`first test ${data.username}`, () => {
        cy.visit('/')
        cy.contains('Sign up').click()
        cy.get('[placeholder="Username"]').type(data.username)
        cy.get('[placeholder="Email"]').type('12')
        cy.get('[placeholder="Password"]').type('12')
        cy.contains('button', 'Sign up').click()
        if (data.errorISDisplayed) {
            cy.get('.error-messages').should('contain.text', data.errormessage)
        } else {
            cy.get('.error-messages').should('not.contain.text', data.errormessage)

        }
    })
})

