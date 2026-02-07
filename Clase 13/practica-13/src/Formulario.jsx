export const Formulario = () => {
    return(
        <form className="p-4 border rounded shadow">
            <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required />
            </div>
            <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input type="password" className="form-control" required />
            </div>
            <button className="btn btn-primary w-100">Ingresar</button>
        </form>
    )
}