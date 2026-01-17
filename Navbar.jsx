function Navbar(){
    return(
        <div>
            <nav className="navbar">
                <div>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0IutJqde9XvdyPMwOKgFb85WFyzFpE6M70A&s" alt="" width="80px"/>
                </div>
                <div>
                    <input type="text" className="input-text" placeholder="Search" />
                </div>
                <div className="items">
                    <ul >
                        <li>Learn</li>
                        <li>Reference</li>
                        <li>Community</li>
                        <li>Blog</li> 
                    </ul>
                </div>
            </nav>
        </div>
    )
}


export default Navbar;