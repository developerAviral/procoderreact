const h2 = React.createElement('div',
    {className: 'container', id: 'container'},
    [
        React.createElement('section', {key: 1},[
            React.createElement(
            'p',
            {key: 2},
            'The library is React, and the framework is Next.js'
            ),
            React.createElement(
                'img',
                {key: 3,style: {width: '1000px'}, src: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg', alt: 'React Logo', width: '100px'}
            )
        ]),
            React.createElement('section', {key: 2},[
            React.createElement('form', {key: 1},[
                React.createElement('div', {key:3, className: 'input-group'},[
                    React.createElement('label', {key:2, htmlFor: 'username'},'Username: '),
                    React.createElement('input', {key:1, id: 'username'})
                ]),
                 React.createElement('div', {key:4, className: 'input-group'},[
                    React.createElement('label', {key:2, htmlFor: 'password'},'Password: '),
                    React.createElement('input', {key:1, id: 'password', type: 'password'})
                ])
            ])
        ])
    ]
    
);
const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(h2);