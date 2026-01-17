import React from 'react'
import { Button, Container, Row, Col, Modal } from 'react-bootstrap'

export default class EmployeeAdd extends React.Component {
    constructor() {
        super()
        this.state = {
            modalVisible: false,
        }
        this.handleSubmit=this.handleSubmit.bind(this)
        this.handleShowModal = this.handleShowModal.bind(this)
        this.handleHideModal = this.handleHideModal.bind(this)
    }
    
    handleShowModal() {
        this.setState({ modalVisible: true, })
    }

    handleHideModal() {
        this.setState({ modalVisible: false, })
    }
    handleSubmit(e) {
        //e.preventDefault()
        const form=document.forms.employeeAdd
        const employee = {
            name: form.name.value,
            extension: form.ext.value,
            email: form.email.value,
            title: form.title.value,
            // now these will be handled by the model, which sets these by default (see model)
            // but remember these are the form properties, not the model properties
            // dateHired: new Date(),
            // isEmployed: true,
        }
        this.props.createEmployee(employee)
        // now reset all the values
        form.name.value=''
        form.ext.value=''
        form.email.value=''
        form.title.value=''
        this.setState({ modalVisible: false, })

    }
    
    render() {
        // form to get user input. We dont need action because we're going to allow it to submit to itself
        // and we'll do e.preventDefault() to prevent the actual default of the form submission
        // and handle everything locally.
        // We want to prevent the form form being submitted because we're going to handle the event ourselves.
        // To handle events like onClick and onSubmit, the properties that we need to supply to the elements are onClick and onSubmit.
        return (
            <>
            <div className="addEmployee">
            <Button                          
                variant="primary" 
                size="sm" 
                onClick={this.handleShowModal}>
                    New Employee
            </Button>
            </div>

            <Modal show={this.state.modalVisible} onHide={this.handleHideModal} centered>
            <Modal.Header closeButton>
                <Modal.Title>Add New Employee</Modal.Title>
            </Modal.Header>

            <Modal.Body>
            <Container fluid>

                <form name="employeeAdd">
                    <Row>
                    <Col md={3}>Name: </Col>
                    <Col md="auto"><input type="text" name="name" /></Col>
                    </Row>
                    
                    <Row>
                    <Col md={3}>Extension: </Col>
                    <Col md="auto"><input type="text" name="ext" maxLength={4} /></Col>
                    </Row>

                    <Row>
                    <Col md={3}>Email:</Col>
                    <Col md="auto"> <input type="text" name="email" /></Col>
                    </Row>
                    
                    <Row>
                    <Col md={3}>Title:</Col>
                    <Col md="auto"><input type="text" name="title" /></Col>
                    </Row>
                </form>
                </Container>
            </Modal.Body>

            <Modal.Footer>
                <Button 
                    type="submit" 
                    variant="success" 
                    size="sm" 
                    className="mt-4" 
                    onClick={this.handleSubmit}>
                        Add Employee
                </Button>
            </Modal.Footer>

            </Modal>
            </>
        )
    }
}