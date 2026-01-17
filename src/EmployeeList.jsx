import React from 'react'
import { Badge, Button, Table, Card, Modal } from 'react-bootstrap'
import { useLocation, Link } from 'react-router-dom'
import EmployeeFilter from './EmployeeFilter.jsx'
import EmployeeAdd from './EmployeeAdd.jsx'


// function EmployeeRow (props) {
//     //const employee=props.employee  
//     function onDeleteClick() {
//         props.deleteEmployee(props.employee._id) // we'll create props.deleteEmployee
//     }
//     return(
//         <tr>
//             <td><Link to={`/edit/${props.employee._id}`}>{props.employee.name}</Link></td>
//             <td>{props.employee.extension}</td>
//             <td>{props.employee.email}</td>
//             <td>{props.employee.title}</td>
//             <td>{props.employee.dateHired.toDateString()}</td>
//             <td>{props.employee.currentlyEmployed ? 'Yes': 'No'}</td>
//             <td><Button variant="danger" size="sm" onClick={onDeleteClick}>X</Button></td>
//         </tr>
//     )
// }


class EmployeeRow extends React.Component {
    constructor() {
        super()
        this.state = { modalVisible: false }
        this.toggleModal = this.toggleModal.bind(this)
        this.handleDelete = this.handleDelete.bind(this)
    }
    handleDelete() {
        this.props.deleteEmployee(this.props.employee._id)
        this.setState({ modalVisible: false, })
    }
    toggleModal() {
        this.setState({ modalVisible: !this.state.modalVisible })
    }
    render() {
        return (
            <tr>
                <td><Link to={`/edit/${this.props.employee._id}`}>{this.props.employee.name}</Link></td>
                <td>{this.props.employee.extension}</td>
                <td>{this.props.employee.email}</td>
                <td>{this.props.employee.title}</td>
                <td>{this.props.employee.dateHired.toDateString()}</td>
                <td>{this.props.employee.currentlyEmployed ? 'Yes' : 'No'}</td>
                <td>
                    <Button variant="danger" size="sm" onClick={this.toggleModal}>X</Button>                
                    <Modal show={this.state.modalVisible} onHide={this.toggleModal} centered>
                        <Modal.Header closeButton>
                            <Modal.Title>Delete Employee?</Modal.Title>
                        </Modal.Header>

                        <Modal.Body>Are you sure you want to delete this employee?</Modal.Body>

                        <Modal.Footer>
                            <Button type="submit" variant="danger" className="mt-4" onClick={this.toggleModal}>Cancel</Button>
                            <Button type="submit" variant="success" className="mt-4" onClick={this.handleDelete}>Yes</Button>
                        </Modal.Footer>
                    </Modal>
                </td>
            </tr>
        )
    }
}


function EmployeeTable(props) {
    const { search } = useLocation() // get the entire URL
    const params = new URLSearchParams(search) // get the params from the URL
    const employedVal =params.get('employed') // get the employed param value

     const empRows = props.employees
     .filter(emp=> employedVal==null ? true: String(emp.currentlyEmployed) == employedVal)
     .map(emp =>
        <EmployeeRow 
        key={emp._id} 
        employee={emp} 
        deleteEmployee= {props.deleteEmployee}/>)
    return(
           <Card>
            <Card.Header as="h5">All Employees <Badge bg="secondary">{empRows.length}</Badge></Card.Header>
            <Card.Body>
                <Card.Text>
                    <Table striped size="sm">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Extension</th>
                                <th>Email</th>
                                <th>Title</th>
                                <th>Date Hired</th>
                                <th>Currently Employed?</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {empRows}
                        </tbody>
                    </Table>
                </Card.Text>
            </Card.Body>
        </Card>

    )
}

// EmployeeList will be our container where all the components will be included
export default class EmployeeList extends React.Component {
    // lifted one level up from EmployeeTable
    constructor() { 
        super()
        //this.state = {employees: initialEmployees}
        this.state = {employees: []}

        // replace the definition of createEmployee with a bound version of itself
        // when we pass this.createEmployee as props to children components, this will refer to EmployeeList
        this.createEmployee = this.createEmployee.bind(this)

        this.deleteEmployee = this.deleteEmployee.bind(this)

    }
    componentDidMount() { // initial rendering
        this.loadData()
    }
    loadData() {
        //console.log('In loadData()..')
        fetch('/api/employees')
        .then(response => response.json())
        .then(data => {
            //console.log('Total count of employes: ', data.count)
            data.employees.forEach(emp => {
                emp.dateHired= new Date(emp.dateHired)
            })
            this.setState({employees: data.employees})
        })
        .catch(err => {console.log(err)})
    }

    // This adds a new employee to the state employees
    createEmployee(emp) {
        // emp.id=this.state.employees.length +1
        // // using slice() to make a shallow copy of the state employees
        // const newEmpList =this.state.employees.slice() // a copy of the state employees, before ading the new employee
        // // now add the new employee passed in to the list 
        // newEmpList.push(emp)
        fetch('/api/employees', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(emp),
        })
        .then(resp => resp.json())
        .then(newEmployee => {
            newEmployee.employee.dateHired=new Date(newEmployee.employee.dateHired)
            newEmployee.employee.isEmployed= newEmployee.employee.isEmployed? 'Yes': 'No'
            const newEmployees = this.state.employees.concat(newEmployee.employee)
            this.setState({employees: newEmployees})
            console.log('Total count of records:', newEmployees.length)
        })
        .catch(err => {console.log(err)})


    }
    deleteEmployee(id) {
        fetch(`/api/employees/${id}`, {method: 'DELETE' })
        .then(resp => {
            if (!resp.ok) {
                console.log('Failed to delete employee.')
            } else {
                // this will do a round trip back to the server and grab all data
                this.loadData()
            }
        })


    }
    render() {
        // Passing this component's state employees as props to the EmployeeTable child component
        // Also, we're passing the method createEmployee as props to the EmployeeAdd component. 
        // This will allow EmployeeAdd to make a call to createEmployee() by using this.props.createEmployee()
        // Finally we need to bind the createEmployee props to the EmployeeList component. 
        // This is done when passing the method to the EmployeeAdd component as props.
        return (
            <React.Fragment>
                    <EmployeeAdd createEmployee={this.createEmployee} />
                    <EmployeeFilter />
                    <EmployeeTable employees={this.state.employees} deleteEmployee={this.deleteEmployee} />
            </React.Fragment>
        )
    }
} // end class 

