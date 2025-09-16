import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Card from 'react-bootstrap/Card';
import { FaRegCalendarAlt } from 'react-icons/fa';
import { RootState, AppDispatch } from '../../../../redux/app/store';
import { getBlog } from '../../../../redux/features/blogSlice';
import './secfour.css';

interface BlogItem {
  id: string;
  title: string;
  time: string;
  text: string;
  image: string;
}

export const SectionFour: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  useEffect(() => {
    dispatch(getBlog());
  }, [dispatch]);

  const blogItems: BlogItem[] = useSelector((state: RootState) => state.blog.value);

  return (
    <div className='sec-four'>
      <div className="sec-four-center">
        <h1 className='sec-four-bloq'>Bloq</h1>
        <div className="secfour-card">
          {blogItems.length > 0 ? (
            blogItems.map((item) => (
              <Card key={item.id} style={{ width: '23rem', cursor: 'pointer' }}>
                <Card.Img
                  variant="top"
                  src={item.image}
                  className='card-image'
                  style={{ width: '100%', height: '190px', objectFit: 'cover' }}
                />
                <Card.Body className='card-body'>
                  <Card.Title className='title'>{item.title}</Card.Title>
                  <Card.Title className='calendar'>
                    <FaRegCalendarAlt className='calendar-logo' />
                    {item.time}
                  </Card.Title>
                  <Card.Text className='text'>{item.text}</Card.Text>
                </Card.Body>
              </Card>
            ))
          ) : (
            <p>Bloq yazıları tapılmadı.</p>
          )}
        </div>
      </div>
    </div>
  );
};
