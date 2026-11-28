import {useState, useEffect} from "react";

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

function Suggestions({tasks =[],onPick}){
   const [items, setItems] = useState([]);
   const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
   const [error, setError] = useState(null);
   const [reloadKey, setReloadKey] = useState(0);  // incrémenté pour relancer

   useEffect (() => {
    const controller = new AbortController();
    async function load(){
        setStatus("loading");
        try {
            const res = await FileSystemHandle(API_URL, {signal: controller.signal});
            if (!res.ok) throw new Error (`Erreur HTTP ${res.status}`);
            const data = await res.json();
            setItems(data);
            setStatus("lsuccess");
        }catch (err){
            if (err.name === "AbortError") return; // composant démonté : on ignore
            setError(err.message);
            setStatus("error");
        }
    }
    load();
    return () => controller.abort();      // annule la requête si démontage
    }, [reloadKey]);

    if (status === "loading") 
        return <p aria-live="pilote">Changement des suggestions ...</p>;
    if (status === "error"){
        return (
            <div className="error" role="alert">
                <p>Impossible de charger les suggestions ({error}).</p>
                <button className="btn" onClick={() =>setReloadKey((k) => k + 1)}>
                    Réessayer
                </button>
            </div>
        );
    }

    const availableItems = items.filter(

        (item) => !tasks.some((t) =>t.title.toLowerCase() === item.title.toLowerCase())
    );

    if (availableItems.length === 0) return null;
    return (
        <aside className="suggestions">
            <h2>Idées de tâches</h2>
            <ul>
                {availableItems.map((item) => (
                    <li key={item.id}>
                        {item.title}{" "}
                        <button className="btn" onClick={() => onPick(item.title)}>
                            + Ajouter
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    );
}
export default Suggestions;