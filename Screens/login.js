import React,{useState} from 'React';
import{View,Text,TextInput,Button,StyleSheet} from 'react-native';

export default function Login({navigation}){
const[name,setName]=useState('')
const[email,setEmail]=useState('')
const[age,setAge]=useState('')
const[password,setPassword]=useState('')

const handleSubmit = ()=>{
    if(!name || !email || !age ||!password){
        alert("enter correct details")
        return;
    }
    if (name.length <3){
        alert("Name must have more than 3 character")
    }
      
    if(!email.includes("@") || !email.includes(".com")){
        alert("email must includes @ and .com")
        return;
    }

    if(!email.includes("@") || !email.includes(".com")){
        alert("email must includes @ and .com")
        return;
    }
}

return(<>
     <View>
        <Text> Login form
             </Text>
        <TextInput placeholder= "Name...." 
        value ={name} 
        onChangeText={setName}> 
        </TextInput>

        <TextInput placeholder= "Age...." 
        value ={age} 
        onChangeText={setAge}>

        </TextInput>
        <TextInput placeholder= "Email...."
         value ={email} 
         onChangeText={setEmail}>

         </TextInput>
        <TextInput placeholder= "Password...." 
        value ={password} 
        onChangeText={setPassword} secureTextEntry>
        
        </TextInput>

        <Button title ="submit" 
        onPress={handleSubmit}
        ></Button>
        
    </View> </>


)}