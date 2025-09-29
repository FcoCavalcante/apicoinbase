import { StyleSheet } from "react-native";

const estilo = StyleSheet.create({
  superior: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 40,
    textAlign: 'center',
  },

  container: {
    backgroundColor: '#f4f5f9',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingBottom: 25,
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 25,
  },

  item: {
    backgroundColor: '#000000',
    borderRadius: 8,
    marginBottom: 10,
    marginRight: 10,
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  textItem: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 5,
  },

  carregando: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 20,
    color: '#333',
  },
});

export default estilo;
