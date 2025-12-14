const { JSDOM } = require('jsdom'); 
const { increment } = require('../src/js/app.js'); 
 
describe('Funcion increment', () =
    let dom; 
    let document; 
 
    beforeEach(() =
        dom = new JSDOM('<!DOCTYPE html><html><body><div id="counter">0</div></body></html>'); 
        document = dom.window.document; 
        global.document = document; 
    }); 
 
    test('deberia incrementar el contador correctamente', () =
        increment(); 
        expect(document.getElementById('counter').textContent).toBe('1'); 
    }); 
}); 
