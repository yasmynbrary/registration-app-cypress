import {REGISTER_SELECTORS as s} from  '../support/selectors' ;
const registerUrl ='http://127.0.0.1:5000/'
const registerApi='/api/register'
const email = `test${Date.now()}@gmail.com`;

function checkValidationError(interception, field, expectedMessage) {
 expect(interception.response).to.exist;
 expect(interception.response.statusCode).to.equal(400);
 expect(interception.response.body.success).to.equal(false);
 expect(interception.response.body.message).to.equal('Please correct the highlighted fields.');
 expect(interception.response.body.errors[field]).to.equal(expectedMessage);
}

function checkSuccessfulRegistration(interception) {
 expect(interception.response).to.exist;
 expect(interception.response.statusCode).to.equal(201);
 expect(interception.response.body.success).to.equal(true);
 expect(interception.response.body.message).to.equal('Registration successful!');
 expect(interception.response.body.user_id).to.be.a('number');
}

describe('Registration API Validation', () => { 
 
  it('Should open the page successfully', () => {

    cy.intercept('GET',  registerUrl).as('home');
    cy.visit(registerUrl)
    cy.wait('@home').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
    });
 });

   it('405 Method Not Allowed', () => {
    cy.request({
  method: 'POST',
  url: registerUrl,
  failOnStatusCode: false
}).then((response) => {
  expect(response.status).to.equal(405);
});

   /* cy.intercept('POST',  registerUrl).as('home');
    cy.visit(registerUrl)
    cy.window().then((win) => {
    win.fetch(registerUrl, { method: 'POST' });
  });
    cy.wait('@home').then((interception) => {
       expect(interception.response).to.exist;
      expect(interception.response.statusCode).to.equal(405);
    });*/
 });

it('Click Register with All Empty Fields', () => {

    cy.intercept('POST',  registerApi).as('register');
    cy.visit(registerUrl);
    cy.get(s.registerButton).click()


    cy.wait('@register').then((interception) => {
  expect(interception.response).to.exist;
  expect(interception.response.statusCode).to.equal(400);

  expect(interception.response.body.success).to.equal(false);

  expect(interception.response.body.message)
    .to.equal('Please correct the highlighted fields.');

  expect(interception.response.body.errors).to.include({
    full_name: 'Please fill out this field.',
    email: 'Please fill out this field.',
    phone: 'Please fill out this field.',
    dob: 'Please fill out this field.',
    gender: 'Please select a gender.',
    password: 'Please fill out this field.',
    confirm_password: 'Please fill out this field.',
    terms: 'Please accept the Terms and Conditions.'
  });
});
});

it('Click Register with Empty Full Name',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400)
expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('Please correct the highlighted fields.');
expect(interception.response.body.errors.full_name).to.equal('Please fill out this field.');*/
  checkValidationError(interception,'full_name','Please fill out this field.');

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
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400);
expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('Please correct the highlighted fields.')
expect(interception.response.body.errors.email).to.equal('Please fill out this field.')*/
checkValidationError(interception,'email','Please fill out this field.');

})
})

it('Click Register with Empty Phone Number',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400);
expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('Please correct the highlighted fields.')
expect(interception.response.body.errors.phone).to.equal('Please fill out this field.')*/
checkValidationError(interception,'phone','Please fill out this field.');

})
})

it('Click Register with Empty Date of Birth',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400);
expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('Please correct the highlighted fields.')
expect(interception.response.body.errors.dob).to.equal('Please fill out this field.')*/
checkValidationError(interception,'dob','Please fill out this field.');

})
})

it('Click Register without selecting Gender',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400);
expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('Please correct the highlighted fields.')
expect(interception.response.body.errors.gender).to.equal('Please select a gender.')*/
checkValidationError(interception,'gender','Please select a gender.');

})
})

it('Click Register with Empty Password',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400);
expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('Please correct the highlighted fields.')
expect(interception.response.body.errors.password).to.equal('Please fill out this field.')*/
checkValidationError(interception,'password','Please fill out this field.');

})
})

it('Click Register with Empty ConfirmPassword',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400);
expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('Please correct the highlighted fields.')
expect(interception.response.body.errors.confirm_password).to.equal('Please fill out this field.')*/
checkValidationError(interception,'confirm_password','Please fill out this field.');

})
})

it('Click Register with Unchecked terms',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400);
expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('Please correct the highlighted fields.')
expect(interception.response.body.errors.terms).to.equal('Please accept the Terms and Conditions.')*/
checkValidationError(interception,'terms','Please accept the Terms and Conditions.');

})
})

it('Click Register with invalid email',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type('InvalidEmail')
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()


cy.wait('@register').then((interception)=>{
 /* expect(interception.response).to.exist;
  expect(interception.response.statusCode).to.equal(400)
  expect(interception.response.body.message).to.equal('Please correct the highlighted fields.');
  expect(interception.response.body.errors.email).to.equal('Please enter a valid email address.');*/
  checkValidationError(interception,'email','Please enter a valid email address.');

})
})

it('Click Register with invalid phone',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+1276')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()


cy.wait('@register').then((interception)=>{
 /* expect(interception.response).to.exist;
  expect(interception.response.statusCode).to.equal(400)
  expect(interception.response.body.message).to.equal('Please correct the highlighted fields.');
  expect(interception.response.body.errors.phone).to.equal('Please enter a valid phone number.');*/
  checkValidationError(interception,'phone','Please enter a valid phone number.');

})
})

it('Click Register with invalid Date of Birth',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+1276234567')
cy.get(s.dobInput).type('202i/02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()


cy.wait('@register').then((interception)=>{
 /* expect(interception.response).to.exist;
  expect(interception.response.statusCode).to.equal(400)
  expect(interception.response.body.message).to.equal('Please correct the highlighted fields.');
  expect(interception.response.body.errors.dob).to.equal('Please enter a valid date.');*/
  checkValidationError(interception,'dob','Please enter a valid date.');

})
})

it('Click Register with  future Date of Birth',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+1276234567')
cy.get(s.dobInput).type('2028-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()


cy.wait('@register').then((interception)=>{
 /* expect(interception.response).to.exist;
  expect(interception.response.statusCode).to.equal(400)
  expect(interception.response.body.message).to.equal('Please correct the highlighted fields.');
  expect(interception.response.body.errors.dob).to.equal('Date of birth cannot be in the future.');*/
  checkValidationError(interception,'dob','Date of birth cannot be in the future.');

})
})


it('Click Register with Valid Entries genderMaleInput',()=>{
  const email = `male${Date.now()}@gmail.com`;
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test00')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(201);
expect(interception.response.body.success).to.equal(true);
expect(interception.response.body.message).to.equal('Registration successful!');
expect(interception.response.body.user_id).to.exist;*/
checkSuccessfulRegistration(interception);

})
})

it('Click Register with Valid Entries genderFemaleInput',()=>{
  const email = `female${Date.now()}@gmail.com`;
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test01')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderFemaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(201);
expect(interception.response.body.success).to.equal(true);
expect(interception.response.body.message).to.equal('Registration successful!');
expect(interception.response.body.user_id).to.exist;*/
checkSuccessfulRegistration(interception);

})
})

it('Click Register with Valid Entries genderOtherInput',()=>{
  const email = `other${Date.now()}@gmail.com`;
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test02')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderOtherInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(201);
expect(interception.response.body.success).to.equal(true);
expect(interception.response.body.message).to.equal('Registration successful!');
expect(interception.response.body.user_id).to.exist;*/
checkSuccessfulRegistration(interception);
})
})


it('Click Register with Duplicate User',()=>{
  const email = `male${Date.now()}@gmail.com`;
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test00')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
/*expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(201);
expect(interception.response.body.success).to.equal(true);
expect(interception.response.body.message).to.equal('Registration successful!');
expect(interception.response.body.user_id).to.exist;*/
checkSuccessfulRegistration(interception);
});

cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test00')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderMaleInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("123")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(409);

expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal('An account with this email already exists.');
expect(interception.response.body.errors.email).to.equal('An account with this email already exists.');


})
});

it('Click Register with Mismatch Password',()=>{
cy.intercept('POST',registerApi).as('register');
cy.visit(registerUrl)
cy.get(s.fullNameInput).type('test test02')
cy.get(s.emailInput).type(email)
cy.get(s.phoneInput).type('+12345678910')
cy.get(s.dobInput).type('2012-02-01')
cy.get(s.genderOtherInput).check()
cy.get(s.passwordInput).type("123")
cy.get(s.confirmPasswordInput).type("12344")
cy.get(s.termsCheckbox).check()
cy.get(s.registerButton).click()

cy.wait('@register').then((interception)=>{
expect(interception.response).to.exist;
expect(interception.response.statusCode).to.equal(400);

expect(interception.response.body.success).to.equal(false);
expect(interception.response.body.message).to.equal("Please correct the highlighted fields.");
expect(interception.response.body.errors.confirm_password).to.equal("Passwords do not match.")

})
})

});