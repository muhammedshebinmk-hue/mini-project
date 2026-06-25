import { useState } from 'react'
import axios from 'axios'
import { Button, Container, Form, Card } from 'react-bootstrap'
import { responsivePropType } from 'react-bootstrap/esm/createUtilityClasses'
import { data, useNavigate } from 'react-router-dom'

function AddProduct() {
  const [product, setProduct] = useState({
    name: '',
    price: '',
    image: '',
    description: ''
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setProduct((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:3000/products/create', product)
      alert('Product added successfully!')
      navigate('/view')
      setProduct({ name: '', price: '', image: '', description: '' })
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Container className='mt-5'>
      <Card className='p-4 shadow border-0'>
        <h2 className='mb-4'>Add Product</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group className='mb-3'>
            <Form.Label>Product Name</Form.Label>
            <Form.Control
              name='name'
              value={product.name}
              onChange={handleChange}
              placeholder='Enter product name'
            />
          </Form.Group>
          <Form.Group className='mb-3'>
            <Form.Label>Price</Form.Label>
            <Form.Control
              type='number'
              name='price'
              value={product.price}
              onChange={handleChange}
              placeholder='Enter price'
            />
          </Form.Group>
          <Form.Group className='mb-3'>
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              name='image'
              value={product.image}
              onChange={handleChange}
              placeholder='Enter image URL'
            />
          </Form.Group>
          <Form.Group className='mb-3'>
            <Form.Label>Description</Form.Label>
            <Form.Control
              as='textarea'
              rows={3}
              name='description'
              value={product.description}
              onChange={handleChange}
              placeholder='Enter description'
            />
          </Form.Group>
          <Button variant='primary' type='submit'>Add Product</Button>
        </Form>
      </Card>
    </Container>
  )
}

export default AddProduct