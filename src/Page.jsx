import React from 'react'
import { Navbar, Nav } from 'react-bootstrap'
import Contents from './Contents.jsx'

// we don't need 'export default' because this function is going to be used here only
function NavBar() {
    const Sep = () => <span> | </span>
    return (
        <Navbar bg="dark" variant="dark">
            <Navbar.Brand href="/">Employee Management Application</Navbar.Brand>
            <Nav>
                <Nav.Link href="/employees">All Employees</Nav.Link>
                <Nav.Link href="/report">Reports</Nav.Link> 
            </Nav>
        </Navbar>
    )

}

export default function Page() {
    return (
        <div>
            <NavBar />
            <Contents />
        </div>
    )
}
