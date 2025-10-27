import React from "react";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {COLORS} from "@/theme/theme.ts";
import {useTranslation} from "react-i18next";


interface ITabs {
    activeTab: number
    setActiveTab: (value: number) => void
}

const ProviderServiceTabs: React.FC<ITabs> = ({activeTab, setActiveTab}) => {
    const {t} = useTranslation()
    return (
        <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tabButton, {borderColor: activeTab === 0 ? COLORS.greenColor : 'transparent'}]}
              onPress={() => setActiveTab(0)}>
              <Text style={styles.tabText}>{t('General')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tabButton, {borderColor: activeTab === 1 ? COLORS.greenColor : 'transparent'}]}
              onPress={() => setActiveTab(1)}>
              <Text style={styles.tabText}>{t('price')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButton, {borderColor: activeTab === 2 ? COLORS.greenColor : 'transparent'}]}
              onPress={() => setActiveTab(2)}>
              <Text style={styles.tabText}>{t('Information')}</Text>
            </TouchableOpacity>
      </View>
    )
}


const  styles = StyleSheet.create({
    tabs: {
    marginTop: 12,
    marginBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  tabButton: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderBottomWidth: 2.5,
    textAlign: 'center',
    borderColor: 'transparent',
    alignItems: 'center',
  },
  tabText: {
    fontWeight: '600'
  },
})

export default ProviderServiceTabs