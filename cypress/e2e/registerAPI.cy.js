import {REGISTER_SELECTORS as s} from  '../support/selectors' ;
const registerUrl ='http://127.0.0.1:5000/'
const registerApi='/api/register'

describe('Register API Test', () => { 
 
  it('Should open the page successfully', () => {

    cy.intercept('GET',  registerUrl).as('home');
    cy.visit(registerUrl)
    cy.wait('@home').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
    });
 });

   it('405 Method Not Allowed', () => {

    cy.intercept('POST',  registerUrl).as('home');
    cy.visit(registerUrl)
    cy.window().then((win) => {
    win.fetch(registerUrl, { method: 'POST' });
  });
    cy.wait('@home').then((interception) => {
       expect(interception.response).to.exist;
      expect(interception.response.statusCode).to.equal(405);
    });
 });

it('Click Register with All Empty Fields', () => {

    cy.intercept('Post',  registerApi).as('register');
    cy.visit(registerUrl);
    cy.get(s.registerButton).click()


    cy.wait('@register').then((interception) => {
       expect(interception.response).to.exist;
      expect(interception.response.statusCode).to.equal(400);
    });
});

it('Click Register with Empty Full Name',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.emailInput).type('test@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(400)

})
})


it('Click Register with Empty Email',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(400)

})
})

it('Click Register with Empty Phone Number',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type('test@gmail.com')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(400)

})
})

it('Click Register with Empty Phone DoB',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type('test@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(400)

})
})

it('Click Register without selecting Gender',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type('test@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(400)

})
})

it('Click Register with Empty Password',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailLabel).type('test@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(400)

})
})

it('Click Register with Empty ConfirmPassword',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type('test@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(400)

})
})

it('Click Register with Unchecked terms',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type('test@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(400)

})
})

it('Click Register with invalid email',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type('testgmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderOtherInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
   expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(422)

})
})

it('Click Register with Valid Entries genderMaleInput',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test00')
cy.get(s.emailInput).type('test00@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(201)

})
})

it('Click Register with Valid Entries genderFemaleInput',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test01')
cy.get(s.emailInput).type('test01@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderFemaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(201)

})
})

it('Click Register with Valid Entries genderOtherInput',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test02')
cy.get(s.emailInput).type('test02@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderOtherInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(201)

})
})


it('Click Register with Duplicate User',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test00')
cy.get(s.emailInput).type('test00@gmail.com')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderOtherInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response.statusCode).to.equal(409)

})
})

});