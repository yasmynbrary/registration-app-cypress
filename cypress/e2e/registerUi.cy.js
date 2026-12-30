import {REGISTER_SELECTORS as s} from  '../support/selectors' ;
const email = `test${Date.now()}@gmail.com`;

describe('Registration Page UI test',()=>{
beforeEach(()=>{ 
cy.visit('http://127.0.0.1:5000/');
});

it('Verify Page Layout ,Headings and Structures',()=>{
    cy.get(s.page).should('be.visible');
    cy.get(s.header).should('be.visible');
    cy.get(s.title).should('be.visible').and('contain.text','Create an Account');
    cy.get(s.subtitle).should('be.visible').and('contain.text','Register to get started')
    cy.get(s.form).should('be.visible');
    cy.get(s.personalSection).should('be.visible')
    cy.get(s.credentialsSection).should('be.visible')
});

it('Personal Information Section Test' ,()=>{
    cy.get(s.personalHeading).should('be.visible').and('contain.text','Personal Information')
   
    cy.get(s.fullNameField).should('be.visible')
     cy.get(s.fullNameLabel).should('be.visible').and('contain.text','Full Name *')
     cy.get(s.fullNameInput).should('be.visible').and('be.enabled').type("test test").should('have.value',"test test")
cy.get(s.fullNameError).should('not.be.visible')
     cy.get(s.emailField).should('be.visible')
     cy.get(s.emailLabel).should('be.visible').and('contain.text','Email Address *')
     cy.get(s.emailInput).should('be.visible').and ('be.enabled').type(email).should('have.value',email)
cy.get(s.emailError).should('not.be.visible')
     cy.get(s.phoneField).should('be.visible')
     cy.get(s.phoneLabel).should('be.visible').and('contain.text','Phone Number *')
     cy.get(s.phoneInput).should('be.visible').and('be.enabled').type("059873456").should('have.value','059873456')
cy.get(s.phoneError).should('not.be.visible')
     cy.get(s.dobField).should('be.visible')
     cy.get(s.dobLabel).should('be.visible').and('contain.text', "Date of Birth *")
     cy.get(s.dobInput).should('be.visible').and('be.enabled').type ('2012-02-05').should('have.value','2012-02-05')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
     cy.get(s.genderMaleInput).should('not.be.checked');
    cy.get(s.genderFemaleInput).should('not.be.checked');
    cy.get(s.genderOtherInput).should('not.be.checked');


     cy.get(s.genderField).should('be.visible')
     cy.get(s.genderLabel).should('be.visible').and('contain.text','Gender *')
     cy.get(s.genderMaleOption).should('be.visible').and('contain.text','Male')
     cy.get(s.genderMaleInput).should('be.visible').and('be.enabled').check().should('be.checked')
     cy.get(s.genderFemaleOption).should('be.visible').and('contain.text','Female')
     cy.get(s.genderFemaleInput).should('be.visible').and('be.enabled').check().should('be.checked')
     cy.get(s.genderMaleInput).should('not.be.checked')
     cy.get(s.genderOtherOption).should('be.visible').and('contain.text','Other')
     cy.get(s.genderOtherInput).should('be.visible').and('be.enabled').check().should('be.checked')
     cy.get(s.genderFemaleInput).should('not.be.checked')
});


it('Account Credential Section Test',()=>{
cy.get(s.credentialsHeading).should('be.visible').and('contain.text','Account Credentials')
cy.get(s.passwordField).should("exist").and('be.visible')
cy.get(s.passwordLabel).should('be.visible').and('contain.text','Password *')
cy.get(s.passwordInput).should('be.visible')
cy.get(s.passwordInput).should('be.enabled').and('have.attr', 'type', 'password').type(123).should('have.value',123)
cy.get(s.confirmPasswordField).should('be.visible')
cy.get(s.confirmPasswordLabel).should('be.visible').and('contain.text','Confirm Password')
cy.get(s.confirmPasswordInput).should('be.visible').and('be.enabled').and('have.attr', 'type', 'password').type(123).should('have.value',123)
cy.get(s.termsField).should('be.visible')
cy.get(s.termsLabel).should('be.visible').and('contain.text','I agree to the Terms and Conditions *')
cy.get(s.termsCheckbox).should('exist').and('be.enabled').should('not.be.checked')
cy.get(s.termsCheckbox).check().should('be.checked')
cy.get(s.termsCheckbox).uncheck().should('not.be.checked')
cy.get(s.passwordError).should('not.be.visible')

cy.get(s.confirmPasswordError).should('not.be.visible')


});

it("Button Test",()=>{
cy.get(s.registerButton).should('exist').and('be.enabled')
cy.get(s.registerButtonText).should('contain.text','Register')


});

it('Login Link',()=>{
cy.get(s.loginPrompt).should('be.visible').and('contain.text', 'Already have an account? Login')
cy.get(s.loginLink).should('exist').and('be.visible').and('have.attr','href')
cy.get(s.loginLink).click()

});

it('Click Register',()=>{
cy.get(s.registerButton).click()
cy.get(s.fullNameError).should('be.visible').and('contain.text','Please fill out this field')
cy.get(s.emailError).should('be.visible').and('contain.text','Please fill out this field')
cy.get(s.phoneError).should('be.visible').and('contain.text','Please fill out this field')
cy.get(s.dobError).should('be.visible').and('contain.text','Please fill out this field')
cy.get(s.genderError).should('be.visible').and('contain.text','Please select a gender')
cy.get(s.passwordError).should('be.visible').and('contain.text','Please fill out this field')
cy.get(s.confirmPasswordError).should('be.visible').and('contain.text','Please fill out this field')
cy.get(s.termsError).should('be.visible').and('contain.text','Please accept the Terms and Conditions')
cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')

})


it("Click Register Empty Full Name",()=>{

    cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type(123)
    cy.get(s.confirmPasswordInput).type(123)
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.fullNameError).should('be.visible').and('contain.text','Please fill out this field.')
    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')

cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')

});

it("Click Register Empty Email",()=>{

    cy.get(s.fullNameInput).type("test test")
    cy.get(s.phoneInput).type("9701987654")
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type(123)
    cy.get(s.confirmPasswordInput).type(123)
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.emailError).should('be.visible').and('contain.text','Please fill out this field.')
    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')


cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')


});

it("Click Register Empty Phone",()=>{

    cy.get(s.fullNameInput).type("test test")
    cy.get(s.emailInput).type(email)
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type(123)
    cy.get(s.confirmPasswordInput).type(123)
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')
    cy.get(s.phoneError).should('be.visible').and('contain.text','Please fill out this field.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')
});

it("Click Register Empty Date of Birth",()=>{

    cy.get(s.fullNameInput).type("test test")
    cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type(123)
    cy.get(s.confirmPasswordInput).type(123)
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')
    cy.get(s.dobError).should('be.visible').and('contain.text','Please fill out this field.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')
});

it("Click Register Empty Gender",()=>{

    cy.get(s.fullNameInput).type("test test")
    cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.dobInput).type("2012-02-01");
    cy.get(s.passwordInput).type(123)
    cy.get(s.confirmPasswordInput).type(123)
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')
    cy.get(s.genderError).should('be.visible').and('contain.text','Please select a gender.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')
});

it("Click Register Empty Password",()=>{

    cy.get(s.fullNameInput).type("test test")
    cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.dobInput).type("2012-02-01");
    cy.get(s.genderMaleInput).check()
    cy.get(s.confirmPasswordInput).type(123)
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')
    cy.get(s.passwordError).should('be.visible').and('contain.text','Please fill out this field.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')
});


it("Click Register Empty Confirm Password",()=>{

    cy.get(s.fullNameInput).type("test test")
    cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.dobInput).type("2012-02-01");
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type(123)
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')
    cy.get(s.confirmPasswordError).should('be.visible').and('contain.text','Please fill out this field.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')
});

it("Click Register Without Accepting Terms and Conditions",()=>{

    cy.get(s.fullNameInput).type("test test")
    cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.dobInput).type("2012-02-01");
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type('123')
    cy.get(s.confirmPasswordInput).type('123')
    cy.get(s.termsCheckbox).uncheck()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')
    cy.get(s.termsError).should('be.visible').and('contain.text','Please accept the Terms and Conditions.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')

});


it('Click Register with Invalid Email',()=>{
    cy.get(s.fullNameInput).type('test test')
   cy.get(s.emailInput).type("testgmail.com")
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type('123')
    cy.get(s.confirmPasswordInput).type('123')
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.emailError).should('be.visible').and('contain.text','Please enter a valid email address')
    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')

})

it('Click Register with Invalid Phone Number',()=>{
    cy.get(s.fullNameInput).type('test test')
   cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("1234AB5678910")
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type('123')
    cy.get(s.confirmPasswordInput).type('123')
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.phoneError).should('be.visible').and('contain.text','Please enter a valid phone number')
    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')

})

it('Click Register with Password Mismatch',()=>{
    cy.get(s.fullNameInput).type('test test')
   cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type('123')
    cy.get(s.confirmPasswordInput).type('12345')
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.confirmPasswordError).should('be.visible').and('contain.text','Passwords do not match')
    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')

})

it('Click Register with Invalid Date of Birth',()=>{
    cy.get(s.fullNameInput).type('test test')
   cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("12345678910")
    cy.get(s.dobInput).type("0012-02-44")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type('123')
    cy.get(s.confirmPasswordInput).type('123')
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.dobError).should('be.visible').and('contain.text','Please enter a valid date.')
    cy.get(s.formMessage).should('be.visible').and('contain.text','Please correct the highlighted fields.')

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')

})

it('Click Register with Valid Entries genderMaleInput',()=>{
    const email = `male${Date.now()}@gmail.com`;
    cy.get(s.fullNameInput).type('test test0')
   cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("+1234567891")
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderMaleInput).check()
    cy.get(s.passwordInput).type('123')
    cy.get(s.confirmPasswordInput).type('123')
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Registration successful!')
    

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')

})

it('Click Register with Valid Entries genderFemaleInput',()=>{
    const email = `female${Date.now()}@gmail.com`;
    cy.get(s.fullNameInput).type('test test1')
   cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("+1234567892")
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderFemaleInput).check()
    cy.get(s.passwordInput).type('123')
    cy.get(s.confirmPasswordInput).type('123')
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Registration successful!')
    

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')

})

it('Click Register with Valid Entries genderOtherInput',()=>{
    const email = `other${Date.now()}@gmail.com`;
    cy.get(s.fullNameInput).type('test test2')
   cy.get(s.emailInput).type(email)
    cy.get(s.phoneInput).type("+1234567893")
    cy.get(s.dobInput).type("2012-02-01")
    cy.get(s.genderOtherInput).check()
    cy.get(s.passwordInput).type('123')
    cy.get(s.confirmPasswordInput).type('123')
    cy.get(s.termsCheckbox).check()
    cy.get(s.registerButton).click()

    cy.get(s.formMessage).should('be.visible').and('contain.text','Registration successful!')
    

cy.get(s.fullNameError).should('not.be.visible')
cy.get(s.emailError).should('not.be.visible')
cy.get(s.phoneError).should('not.be.visible')
cy.get(s.dobError).should('not.be.visible')
cy.get(s.genderError).should('not.be.visible')
cy.get(s.passwordError).should('not.be.visible')
cy.get(s.confirmPasswordError).should('not.be.visible')
cy.get(s.termsError).should('not.be.visible')

})
});

