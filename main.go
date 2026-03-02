package main

import (
	"encoding/json"
	"net/http"
)


type data struct{
	Palavra string `json:"palavra"`
}

func handleMinhaFuncNonPrivate(w http.ResponseWriter, r *http.Request){
	var printar data
	
	json.NewDecoder(r.Body).Decode(&printar)

	printar.Palavra += " Estive aqui"
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(printar)
}

func main(){

	http.HandleFunc("/escrever", handleMinhaFuncNonPrivate)
	http.ListenAndServe(":8080", nil)
}