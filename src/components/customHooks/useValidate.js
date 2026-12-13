import { useState } from "react";

const ALLOWED_CATEGORIAS = ['compras', 'productos', 'destinado'];
const ALLOWED_TIPOS = ['GASTO', 'RECARGA'];
const cleanText = (val) => (typeof val === 'string' ? val.trim() : '');

export const useValidate=()=>{
    const [error,setError]=useState({})
    const [errorMonto,setErrorMonto]=useState({})
    const validateMonto=(values)=>{
        const{titulo,desc,cantidad,categoria}=values

        if(cleanText(titulo)===''){
            setErrorMonto({titulo:'campo vacio'})
            return true
        }else if(cleanText(desc)===''){
            setErrorMonto({desc:'campo vacio'})
            return true
        }else if(cantidad===''){
            setErrorMonto({cantidad:'campo vacio'})
            return true
        }else if(!/^\d+$/.test(String(cantidad)) || Number(cantidad)<=0){
            setErrorMonto({cantidad:'debe ser mayor a 0'})
            return true
        }else if(!ALLOWED_CATEGORIAS.includes(categoria)){
            setErrorMonto({categoria:true})
            return true
        }
    }
    
    const validateGasto=(values,maxValue)=>{
        const{desc,cantidad,categoria,tipo}=values

        if(cleanText(desc)===''){
            setError({desc:true})
            return true
        }else if(cantidad===''){
            setError({cantidad:'campo vacio'})
            return true
        }else if(!/^\d+$/.test(String(cantidad)) || Number(cantidad)<=0){
            setError({cantidad:'debe ser mayor a 0'})
            return true
        }else if(!ALLOWED_TIPOS.includes(tipo)){
            setError({tipo:true})
            return true
        }else if(Number(cantidad)>Number(maxValue) && tipo==='GASTO'){
            setError({cantidad:'la cantidad no puede superar el monto'})
            return true
        }else if(!ALLOWED_CATEGORIAS.includes(categoria)){
            setError({categoria:true})
            return true
        }
    }
    return{
        validateGasto,
        validateMonto,
        error,
        setError,
        errorMonto,
        setErrorMonto
    }
}