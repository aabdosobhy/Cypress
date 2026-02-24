/// <reference types="cypress"/>

import { onDatepickerPage } from "../page-objects/datepickerPage"
import { onFormLayoutsPage } from "../page-objects/FormLayoutsPage"
import { navigateTo } from "../page-objects/navigationPage"

beforeEach('Open application', () => {
    // cy.visit('/')
    cy.openHomePage() 
})

it('navigation test', () => {
    navigateTo.formLayoutsPage()
    navigateTo.datePickerPage()
    navigateTo.toolTipPage()
    navigateTo.toasterPage()
})

it.only('test with page object', () =>{
    navigateTo.formLayoutsPage()
    onFormLayoutsPage.submitUsingTheGridForm('abdo', 'password', 1)
    onFormLayoutsPage.submitUsingTheGridForm('hello@test.com', 'veryGoodPassword', 0)
    onFormLayoutsPage.submitBasicForm('hello@test.com', 'Welcome', false)
    navigateTo.datePickerPage()
    onDatepickerPage.selectCommonDatepickerDateFromToday(5)
    onDatepickerPage.selectRangeDatepickerFromToday(10, 50)
})