const press = (key) => {
  const name = new RegExp(`^${Cypress._.escapeRegExp(key)}$`);
  cy.contains('button', name).click();
};

const calculate = (expression) => {
  press('AC');
  expression.split('').forEach(press);
  press('=');
};

const checkDashboard = (value) => {
  cy.get('[data-test="dashboard"]').should('have.value', value);
};

describe('e2e test for calculator app', () => {
  let bnt1, btn2, btn3, btn4, btn5, btn6, btn7, btn8, btn9, btn0;
  let btnPlus, btnMinus, btnEqual, dashboard;

  before(() => {
    cy.visit('http://localhost:3000/');
    cy.get('[data-test="btn-1"]').then(($el) => {
      bnt1 = $el
    });
    btn2 = cy.get('[data-test="btn-2"]').then(($el) => {
      btn2 = $el
    });
    cy.get('[data-test="btn-6"]').then(($el) => {
      btn6 = $el
    });
    cy.get('[data-test="btn-9"]').then(($el) => {
      btn9 = $el
    });
    cy.get('[data-test="btn-plus"]').then(($el) => {
      btnPlus = $el
    });
    cy.get('[data-test="btn-minus"]').then(($el) => {
      btnMinus = $el
    });
    cy.get('[data-test="dashboard"]').then(($el) => {
      dashboard = $el
    });
    cy.get('[data-test="btn-equal"]').then(($el) => {
      btnEqual = $el
    });
  });

  it('should check expression 2+9-6', () => {
    btn2.click()
    btnPlus.click()
    btn9.click()
    btnMinus.click()
    btn6.click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('2+9-6');
    })

  })

  it('should check result of expression 2+9-6', () => {
    btnEqual.click()
    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('5');
    })

  })
  it('should check result of expression 1+2+3+4-5-6-7-8-9', () => {
    calculate('1+2+3+4-5-6-7-8-9');
    checkDashboard('-25');
  })
  it('should check result expression 10/10', () => {
    calculate('10/10');
    checkDashboard('1');
  })

  it('should check result expression 0.5*10', () => {
    calculate('0.5*10');
    checkDashboard('5');
  })

  it('should check result expression -0.1*99', () => {
    press('AC');
    press('+/-');
    '0.1*99='.split('').forEach(press);
    checkDashboard('-9.9');
  })

  it('should calculate 10 percent of 1,000', () => {
    calculate('1000*10%');
    checkDashboard('100');
  })

  it('should check clear button', () => {
    press('5');
    press('AC');
    checkDashboard('');
  })

  it('should check save button', () => {
    press('AC');
    press('9');
    press('Save');
    cy.window().its('localStorage.result').should('equal', '9');
  })

  it('should check paste button', () => {
    press('AC');
    press('6');
    press('Save');
    press('AC');
    press('Paste');
    checkDashboard('6');
  })

  it('should check change theme, toggle theme button', () => {
    cy.visit('http://localhost:3000/');
    cy.get('body').should('have.class', 'theme-one');
    press('theme');
    cy.get('body').should('have.class', 'theme-second');
    press('theme');
    cy.get('body').should('have.class', 'theme-one');
  })

})
