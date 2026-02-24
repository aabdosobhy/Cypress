/// <reference types="cypress" />
import { faker } from '@faker-js/faker';


it('first test', {tags: '@smoke'},() => {
    // cy.intercept('GET', Cypress.env('apiUrl')+'tags', {fixture: 'tags.json'})
    // cy.intercept('GET', Cypress.env('apiUrl')+'articles?limit=10&offset=0', {fixture: 'articles.json'})
    cy.intercept('GET', '**/tags', { fixture: 'tags.json' })
    cy.intercept('GET', '**/articles*', { fixture: 'articles.json' })

    cy.uiLogin()
    // cy.get('app-auth-page').find('button').click()

})

it('modify api response', {retries: 2, tags:['@smoke', '@likes']}, () => {
    cy.intercept('GET', '**/articles*', req => {
        req.continue(res => {
            res.body.articles[0].favoritesCount = 9999999
            res.send(res.body)
        })
    })
    cy.uiLogin()
    cy.get('app-favorite-button').first().should('contain.text', '9999999')
})


it('Router Matcher', () => {
    cy.intercept({ method: 'GET', pathname: 'tags' }, { fixture: 'tags.json' })
    cy.intercept('GET', '**/articles*', { fixture: 'articles.json' })

    cy.uiLogin()
    // cy.get('app-auth-page').find('button').click()

})

it('waiting for API', () => {
    cy.intercept('GET', '**/articles*').as('articleApiCall')

    cy.uiLogin()
    cy.wait('@articleApiCall').then(apiArticleObject => {
        console.log(apiArticleObject)
        expect(apiArticleObject.response.body.articles[0].title).to.contain('Bondar Academy')
    })
    // cy.get('app-article-list').should('contain.text', 'Bondar Academy')
    cy.get('app-article-list').invoke('text').then(allArticleTexts => {
        expect(allArticleTexts).to.contain('Bondar Academy')
    })
})

it('delete article', () => {
    const titleOfTheArticle = faker.person.fullName()
    cy.loginToApplication()

    cy.get('@accessToken').then(accessToken => {
        cy.request({
            url: Cypress.env('apiUrl')+'articles/',
            method: 'POST',
            body: {
                "article": {
                    "title": titleOfTheArticle,
                    "description": faker.person.jobTitle(),
                    "body": faker.lorem.paragraph(20),
                    "tagList": []
                }
            },
            headers: { 'Authorization': 'Token ' + accessToken }
        }).then(response => {
            expect(response.status).to.equal(201)

            expect(response.body.article.title).to.equal(titleOfTheArticle)
            const articleID = response.body.article.slug
            // cy.request({
            //     url: Cypress.env('apiUrl')+'articles/'+`${articleID}`,
            //     method: 'DELETE',
            //     headers: { 'Authorization': accessToken }
            // })

        })
    })

    cy.contains(titleOfTheArticle).click()
    cy.intercept('GET', '**/articles*').as('articleApiCall')
    cy.contains('button', 'Delete Article').first().click()
    cy.wait('@articleApiCall')
    cy.get('app-article-list').should('not.contain.text', titleOfTheArticle)
})

it('api testing', () => {
    cy.request({
        url: Cypress.env('apiUrl')+'users/login',
        method: 'POST',
        body: {
            "user": {
                "email": "cypress@test.test.com",
                "password": "Cypress123"
            }
        }
    }).then(response => {
        expect(response.status).to.equal(200)
        const accessToken = 'Token ' + response.body.user.token

        cy.request({
            url: Cypress.env('apiUrl')+'articles/',
            method: 'POST',
            body: {
                "article": {
                    "title": "test title Cypress API Testing",
                    "description": "some description",
                    "body": "this is a body",
                    "tagList": []
                }
            },
            headers: { 'Authorization': accessToken }
        }).then(response => {
            expect(response.status).to.equal(201)

            expect(response.body.article.title).to.equal('test title Cypress API Testing')
            const articleID = response.body.article.slug
        })

        cy.request({
            url: Cypress.env('apiUrl')+'articles?limit=10&offset=0',
            method: 'GET',
            headers: { 'Authorization': accessToken }
        }).then(response => {
            expect(response.status).to.equal(200)
            expect(response.body.articles[0].title).to.equal('test title Cypress API Testing')
            const articleID = response.body.articles[0].slug

            cy.request({
                url: `${Cypress.env('apiUrl')}articles/${articleID}`,
                method: 'DELETE',
                headers: { 'Authorization': accessToken }
            }).then(response => {
                expect(response.status).to.equal(204)

            })
        })
        cy.request({
            url: Cypress.env('apiUrl')+'articles?limit=10&offset=0',
            method: 'GET',
            headers: { 'Authorization': accessToken }
        }).then(response => {
            expect(response.status).to.equal(200)
            expect(response.body.articles[0].title).to.not.equal('test title Cypress API Testing')
        })
    })
})