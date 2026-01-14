import React,{useState, useEffect} from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image} from 'react-native';

// Exercise 1C - Create a new variable named originalData
let originalData = [];

const App = () => {
    const [myData, setMyData] = useState([]);

    // Exercise 1B - add useEffect()
    useEffect(() => {
        // Exercise 1A - Add fetch()
        const myurl = "https://onlinecardappwebservice-dwl0.onrender.com/allcards"
        fetch(myurl)
            .then((response)=>{
                return response.json();
            } )
            .then((myJson)=>{
                setMyData(myJson);
                originalData = myJson;
            })
    }, []);

    // Exercise 1C - add FilterData()
    const FilterData = (text) => {
        if(text!='') {
            let myFilteredData = originalData.filter((item) =>
                item.card_name.toLowerCase().includes(text.toLowerCase())
                );
            setMyData(myFilteredData);
        }
        else {
            setMyData(originalData);
        }
    }
    const renderItem = ({item, index}) => {
        return (
            <View style={{borderWidth: 1, flexDirection: "row", margin: 10, padding: 10, alignItems: 'center', justifyContent: 'space-between'}}>
                <Text style={{fontSize: 20, fontWeight: "bold"}}>{item.card_name}</Text>
                <Image source={{uri:item.card_pic}} style={{ width: 120, height: 180}} />
            </View>
        );
    };

    return (
        <View>
            <StatusBar/>
            <Text>Search:</Text>
            <TextInput style={{borderWidth:1}} onChangeText={(text)=>{FilterData(text)}}/>
            <FlatList data={myData} renderItem={renderItem} />
        </View>
    );
}

export default App;
