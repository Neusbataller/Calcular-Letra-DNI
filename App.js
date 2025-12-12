import React, { Component } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';


const letras=['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P','D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

export default class App extends Component {
  constructor (props){
    super(props);

    this.state={
      nif:'',
      letra: '',
    };
  }
  
  handleChangeNif=(texto)=>{
    const soloNumeros=texto.replace(/[^0-9]/g,'');
    this.setState({ nif: soloNumeros }, () => {
      if (this.state.nif.length === 8) {
        const numero = parseInt(this.state.nif, 10);
        const resto = numero % 23;
        const letraCalculada = letras[resto];
        this.setState({ letra: letraCalculada });
      } else {
        this.setState({ letra: '' });
      }
    });
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Calculador Letra NIF</Text>

        <Text style={styles.subtitle}>
          App para calcular la letra del NIF:
        </Text>

        <View style={styles.row}>
          <TextInput
            style={styles.inputNif}
            value={this.state.nif}
            onChangeText={this.handleChangeNif}
            keyboardType="numeric"
            maxLength={8}
          />

          <TextInput
            style={styles.inputLetra}
            value={this.state.letra}
            editable={false}
          />
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 60,
  },

  title: {
    fontSize: 28,
    color: 'green',
    marginBottom: 30,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: 'purple',
    marginBottom: 40,
    textAlign: 'center',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },

  inputNif: {
    fontSize: 26,
    color: 'red',
    borderBottomWidth: 2,
    borderBottomColor: 'red',
    minWidth: 140,
    textAlign: 'center',
    marginRight: 20,
  },

  inputLetra: {
    fontSize: 26,
    color: 'blue',
    borderBottomWidth: 2,
    borderBottomColor: 'blue',
    minWidth: 60,
    textAlign: 'center',
  },
});