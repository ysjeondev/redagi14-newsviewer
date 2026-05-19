import React, { useState } from 'react';
import Categories from './components/Categories';
import NewsList from './components/NewsList';

function App() {
    const [category, setCategory] = useState('all');

    return (
        <>
            <Categories category={category} onSelect={setCategory} />
            <NewsList category={category} />
        </>
    );
}

export default App;