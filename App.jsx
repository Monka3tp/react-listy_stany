import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    const dania = [
        {
            "nazwa": "Rosół z makaronem",
            "typ": "zupa",
            "składniki": ["kurczak", "marchew", "seler", "makaron", "pietruszka"],
            "wegetariańska": false,
            "cena": 14.50
        },
        {
            "nazwa": "Zupa pomidorowa z ryżem",
            "typ": "zupa",
            "składniki": ["pomidory", "ryż", "bulion warzywny"],
            "wegetariańska": true,
            "cena": 13.00
        },
        {
            "nazwa": "Krem z brokułów",
            "typ": "zupa",
            "składniki": ["brokuły", "śmietanka", "czosnek"],
            "wegetariańska": true,
            "cena": 15.00
        },
        {
            "nazwa": "Żurek z jajkiem i kiełbasą",
            "typ": "zupa",
            "składniki": ["zakwas", "kiełbasa", "jajko", "majeranek"],
            "wegetariańska": false,
            "cena": 16.00
        },
        {
            "nazwa": "Barszcz czerwony z uszkami",
            "typ": "zupa",
            "składniki": ["buraki", "uszkami z grzybami"],
            "wegetariańska": true,
            "cena": 14.00
        },
        {
            "nazwa": "Schabowy z ziemniakami i kapustą",
            "typ": "drugie danie",
            "składniki": ["schab", "ziemniaki", "kapusta"],
            "wegetariańskie": false,
            "cena": 32.00
        },
        {
            "nazwa": "Pierogi ruskie z cebulką",
            "typ": "drugie danie",
            "składniki": ["ciasto", "ser biały", "ziemniaki", "cebula"],
            "wegetariańskie": true,
            "cena": 26.00
        },
        {
            "nazwa": "Gulasz wołowy z kaszą gryczaną",
            "typ": "drugie danie",
            "składniki": ["wołowina", "papryka", "kasza gryczana"],
            "wegetariańskie": false,
            "cena": 34.00
        },
        {
            "nazwa": "Kotlet mielony z puree i marchewką",
            "typ": "drugie danie",
            "składniki": ["mięso mielone", "ziemniaki", "marchew"],
            "wegetariańskie": false,
            "cena": 30.00
        },
        {
            "nazwa": "Kotlety z soczewicy z surówką",
            "typ": "drugie danie",
            "składniki": ["soczewica", "cebula", "marchew", "sałata"],
            "wegetariańskie": true,
            "cena": 28.00
        }
    ]
    const [rodzaj, setRodzaj] = useState("")
    const daniaNaStrone = dania.map(el => <>
        {el.typ==rodzaj && <>
            <p><h2>{el.nazwa}</h2></p><p>{el.cena}</p>
            <ol>
                {el.składniki.map(sk => <li>{sk}</li>)}
            </ol>
        </>}
    </> )

    const [napis, setNapis] = useState("")
    const [check, setCheck] = useState(false)
    const [napiswybrany, setNapiswybrany] = useState("")
    const [opcjawybrana, setOpcjawybrana] = useState(false)
  return (
    <>
        <h1>Zadanie</h1>

        <select onChange={e => setRodzaj(e.target.value)}>
            <option value=""></option>
            <option value="zupa">zupa</option>
            <option value="drugie danie">drugie danie</option>
        </select>
        <p>{daniaNaStrone}</p>

        <h1>FORMULARZ</h1>
        <form onSubmit = {(e) => {
            e.preventDefault() //zmienia domyslne zachowanie submit
            console.log("test")
            setNapiswybrany(napis)
            setOpcjawybrana(check)
        }}>
            <label htmlFor="imie">Imię </label>
            <input type="text" id="imie" onChange={(e) => {setNapis(e.target.value)}}/>
            <input type="checkbox" onChange={(e) => {setCheck(e.target.checked)}}/>
            <button>Dodaj</button>
        </form>
        {napis} {check?<>tak</>:<>nie</>}
        <p>{napiswybrany}</p>
        <p>{opcjawybrana ? <>tak po zatwierdzeniu</> : <>nie po zatwierdzeniu</> }</p>
      </>
  )
}

export default App
