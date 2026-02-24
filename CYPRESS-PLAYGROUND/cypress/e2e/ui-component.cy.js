/// <reference types="cypress" />

beforeEach('open application', () => {
    cy.visit('/')
})

it('input fields', () => {
    cy.contains('Forms').click()
    cy.contains('Form Layouts').click()

    const name = 'abdo'
    cy.get('#inputEmail1').type('Hello@Nana.com', { delay: 200 }).clear().type('Hello').clear()
    cy.contains('nb-card', 'Using the Grid').contains('Email').type(`${name}@test.com`)

    cy.get('#inputEmail1').should('not.have.value', '').clear().type('test@hello.com')
    cy.press(Cypress.Keyboard.Keys.TAB)

    cy.get('#inputEmail1').invoke('prop', 'value').then(value => {
        console.log(value)
    })
    // cy.contains('Auth').click()
    // cy.contains('Login').click()

    // cy.get('#input-email').type('test@bondaracedemy.com')
    // cy.get('#input-password').type('12345{enter}')

})

it('Radio buttons', () => {

    cy.contains('Forms').click()
    cy.contains('Form Layouts').click()

    cy.contains('nb-card', 'Using the Grid').find('[type="radio"]').then(allRadiobuttons => {
        cy.wrap(allRadiobuttons).eq(0).check({ force: true }).should('be.checked')
        cy.wrap(allRadiobuttons).eq(1).check({ force: true })
        cy.wrap(allRadiobuttons).eq(0).should('not.be.checked')
        cy.wrap(allRadiobuttons).eq(2).should('be.disabled')

    })

    cy.contains('nb-card', 'Using the Grid').contains('Option 1').click({ force: true })
    cy.contains('nb-card', 'Using the Grid').contains('label', 'Option 1').find('input').check({ force: true })


})

it('checkboxes', () => {

    cy.contains('Modal & Overlays').click()
    cy.contains('Toastr').click()

    cy.get('[type="checkbox"]').check({ force: true })
    // cy.get('[type="checkbox"]').uncheck({ force: true })

    // cy.get('[type="checkbox"]').click({ force: true, multiple: true })

    cy.get('[type="checkbox"]').should('be.checked')


    cy.get('[type="checkbox"]').then(checkboxes => {
        cy.wrap(checkboxes).eq(1).uncheck({ force: true })
    })
})


it('Lists and Download', () => {
    cy.contains('Modal & Overlays').click()
    cy.contains('Toastr').click()

    cy.contains('div', 'Toast type:').find('select').select('info').should('have.value', 'info')

    cy.contains('div', 'Position:').find('button').click()
    cy.get('.option-list').contains('bottom-right').click()
    cy.contains('div', 'Position:').find('button').should('have.text', 'bottom-right')

    cy.contains('div', 'Position:').find('button').then(dropdown => {
        cy.wrap(dropdown).click()
        cy.get('.option-list nb-option').each((option, index, list) => {
            cy.wrap(option).click()
            console.log(index)
            console.log('my_lista:', list)
            if (index < list.length - 1)
                cy.wrap(dropdown).click()
        })

    })

})

it('tooltips', () => {
    cy.contains('Modal & Overlays').click()
    cy.contains('Tooltip').click()

    // trigger can use anyof the 'Event Listners in the website 
    cy.contains('button', 'Top').trigger('mouseenter')
    cy.get('nb-tooltip').should('have.text', 'This is a tooltip')
})


it('dialog boxes', () => {
    cy.contains('Tables & Data').click()
    cy.contains('Smart Table').click()

    //1.
    cy.get('.nb-trash').first().click()
    cy.on('window:confirm', confirm => {
        expect(confirm).to.equal('Are you sure you want to delete?')
    })

    //2.
    cy.window().then(win => {
        cy.stub(win, 'confirm').as('dialogBox').returns(true)

    })
    cy.get('.nb-trash').first().click()
    cy.get('@dialogBox').should('be.calledWith', 'Are you sure you want to delete?')


})

it('web tables', () => {
    cy.contains('Tables & Data').click()
    cy.contains('Smart Table').click()

    //1. find by text
    cy.get('tbody').contains('tr', 'Larry').then(tableRow => {
        cy.wrap(tableRow).find('.nb-edit').click()
        cy.wrap(tableRow).find('[placeholder="Age"]').clear().type('35')
        cy.wrap(tableRow).find('.nb-checkmark').click()
        cy.wrap(tableRow).find('td').last().should('have.text', '35')
    })

    //2. find by index
    cy.get('.nb-plus').click()
    cy.get('thead tr').eq(2).then(tableRow => {
        cy.wrap(tableRow).find('[placeholder="First Name"]').type('John')
        cy.wrap(tableRow).find('[placeholder="Last Name"]').type('Smith')
        cy.wrap(tableRow).find('.nb-checkmark').click()

    })

    cy.get('tbody tr').first().find('td').then(tableColumns => {
        cy.wrap(tableColumns).eq(2).should('have.text', 'John')
        cy.wrap(tableColumns).eq(3).should('have.text', 'Smith')
    })


    //3. Looping through the rows

    const ages = [20, 30, 40, 200]

    cy.wrap(ages).each(age => {
        cy.get('[placeholder="Age"]').clear().type(age)
        cy.wait(500)
        cy.get('tbody tr').each(tableRows => {
            if (age == 200)
                cy.wrap(tableRows).should('contain.text', ' No data found ')
            else
                cy.wrap(tableRows).find('td').last().should('have.text', age)
        })
    })
})

it('Date Picker', () => {
    cy.contains('Forms').click()
    cy.contains('Datepicker').click()


    function selectDateFromCurrentDay(day) {
        let date = new Date()
        date.setDate(date.getDate() + day)
        let futureDay = date.getDate()
        let futureMonthLong = date.toLocaleDateString('en-US', { month: 'long' })
        let futureMonthShort = date.toLocaleDateString('en-US', { month: 'short' })
        let futureYear = date.getFullYear()
        let dateToAssert = `${futureMonthShort} ${futureDay}, ${futureYear}`

        cy.get('nb-calendar-view-mode').invoke('text').then(calendarMonthAndYear => {
            if (!calendarMonthAndYear.includes(futureMonthLong) || !calendarMonthAndYear.includes(futureYear)) {
                cy.get('[data-name="chevron-right"]').click()
                selectDateFromCurrentDay(day)
            }
            else {
                cy.get('.day-cell').not('.bounding-month').contains(futureDay).click()

            }
        })
        return dateToAssert
    }

    cy.get('[placeholder="Form Picker"]').then(input => {
        cy.wrap(input).click()
        const dateToAssert = selectDateFromCurrentDay(0)
        cy.wrap(input).should('have.value', dateToAssert)
    })
})

it('Slider', ()=>{
    cy.get('[tabtitle="Temperature"] circle')
        .invoke('attr', 'cy', '12.40')
        .invoke('attr', 'cx', '166.63')
        .click()

    cy.get('[class="value temperature h1"]').should('contain.text', '22')
})

it('drag and drop', () => {
    cy.contains('Extra Components').click()
    cy.contains('Drag & Drop').click()

    cy.get('#todo-list div').first().trigger('dragstart')
    cy.get('#drop-list').trigger('drop')
})

it.only('iframes', ()=>{
    cy.contains('Modal & Overlays').click()
    cy.contains('Dialog').click()
    cy.frameLoaded('[data-cy="esc-close-iframe"]')

    cy.iframe('[data-cy="esc-close-iframe"]').contains('Open Dialog with esc close').click()
    cy.contains('Dismiss Dialog').click()

    cy.enter('[data-cy="esc-close-iframe"]').then(getBody => {
        getBody().contains('Open Dialog with esc close').click()
        cy.contains('Dismiss Dialog').click()
        getBody().contains('Open Dialog without esc close').click()
        cy.contains('OK').click()
               
    })
})