import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import NewsItem from './NewsItem';
import axios from 'axios';

const NewsListBlock = styled.div`
    box-sizing : border-box;
    padding-bottom:3rem;
    width:768px;
    margin:0 auto;
    margin-top:2rem;

    @media screen and (max-width:768px){
        width:100%;
        padding-left:1rem;
        padding-right:1rem;
    }
`;

const NewsList = ({ category }) => {
    const [articles, setArticles] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            try {
                    const categoryMap = {
                    all: 'korea',
                    business: 'business',
                    entertainment: 'entertainment',
                    health: 'health',
                    science: 'science',
                    sports: 'sports',
                    technology: 'technology'
                    };

                const response = await axios.get(
                     'https://newsapi.org/v2/everything',
                    {
                        params: {
                            q: categoryMap[category],
                            sortBy: 'publishedAt',
                            language: 'en',
                            apiKey: 'cc7b357660d74eab9f2e48eca0bbb52c'
                        }
                    }
                );
                
                console.log('현재 카테고리:', category);
                console.log('API 응답:', response.data);
                console.log('기사 목록:', response.data.articles);


                setArticles(response.data.articles);
            } catch (e) {
                console.log(e);
            }

            setLoading(false);
        };

        fetchData();
    }, [category]);

    if (loading) {
        return <NewsListBlock>대기 중...</NewsListBlock>;
    }

    if (!articles) {
        return null;
    }

    return (
        <NewsListBlock>
            {articles.map(article => (
                <NewsItem
                    key={article.url}
                    article={article}
                />
            ))}
        </NewsListBlock>
    );
};

export default NewsList;