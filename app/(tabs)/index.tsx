import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';

export default function HomeScreen() {

const [goal, setGoal] = useState('');
const [goals, setGoals] = useState<any[]>([]);

function addGoal() {
if(goal.trim().length === 0) return;

setGoals([...goals, {id: Math.random().toString(), text: goal, done:false}]);
setGoal('');
}

function deleteGoal(id:string){
setGoals(goals.filter(goal => goal.id !== id));
}

function toggleDone(id:string){
setGoals(goals.map(goal =>
goal.id === id ? {...goal, done: !goal.done} : goal
));
}

return (
<View style={styles.container}>

<Text style={styles.title}>Goal Manager</Text>

<TextInput
placeholder="Enter goal"
value={goal}
onChangeText={setGoal}
style={styles.input}
/>

<Button title="Add Goal" onPress={addGoal}/>

<FlatList
data={goals}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(
<View style={styles.goalItem}>

<TouchableOpacity onPress={()=>toggleDone(item.id)}>
<Text style={item.done ? styles.done : styles.text}>
{item.text}
</Text>
</TouchableOpacity>

<Button title="Delete" onPress={()=>deleteGoal(item.id)}/>

</View>
)}
/>

</View>
);
}

const styles = StyleSheet.create({
container:{
flex:1,
padding:40
},
title:{
fontSize:24,
marginBottom:20
},
input:{
borderWidth:1,
padding:10,
marginBottom:10
},
goalItem:{
flexDirection:'row',
justifyContent:'space-between',
marginTop:10
},
text:{
fontSize:18
},
done:{
fontSize:18,
textDecorationLine:'line-through',
color:'gray'
}
});