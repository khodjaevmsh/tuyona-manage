import React, {useEffect, useState, useMemo} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
  Pressable, ScrollView,
} from 'react-native';
import {COLORS, height} from '@/theme/theme.ts';
import {t} from 'i18next'

const CustomSelect = ({
  options: optionList = [],
  optionsWithCategory,
  onSelect,
  placeholder = t('Select'),
  labelRenderer,
  selectedItemId,
  disabled = false,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [activeCategory, setActiveCategory] = useState(
    optionsWithCategory?.[0] || null,
  );
  const options = useMemo(
    () =>
      optionsWithCategory
        ? optionsWithCategory?.flatMap(item => item.services) || []
        : optionList,
    [optionList, optionsWithCategory, activeCategory],
  );

  useEffect(() => {
    if (selectedItemId) {
      const foundOption = options.find(
        item => item?.id.toString() === selectedItemId?.toString(),
      );
      if (foundOption) {
        setSelectedOption(foundOption);
        onSelect?.(foundOption);
      }
    }
  }, []);
  function mixWithWhite(hex, mixRatio = 0.7) {
    let num = parseInt(hex.slice(1), 16),
      r = num >> 16,
      g = (num >> 8) & 0x00ff,
      b = num & 0x0000ff;

    r = Math.round(r + (255 - r) * mixRatio);
    g = Math.round(g + (255 - g) * mixRatio);
    b = Math.round(b + (255 - b) * mixRatio);

    return `#${((1 << 24) | (r << 16) | (g << 8) | b)
      .toString(16)
      .slice(1)
      .toUpperCase()}`;
  }
  const handleSelect = option => {
    setSelectedOption(option);
    onSelect?.(option);
    setIsModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.selectBox, disabled ? {backgroundColor: COLORS.lightGray, borderWidth: 0} : {}]}
        disabled={disabled}
        onPress={() => setIsModalVisible(true)}>
        <Text
          style={selectedOption ? styles.selectedText : styles.placeholderText}>
          {selectedOption
            ? labelRenderer?.(selectedOption) || selectedOption.label
            : placeholder}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}>
        <Pressable
          style={styles.modalBackground}
          onPress={() => setIsModalVisible(false)}>
          <Pressable
            style={styles.modalContainer}
            onPress={event => event.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{placeholder}</Text>
            </View>

            {optionsWithCategory && (
              <ScrollView horizontal contentContainerStyle={styles.categoryContainer}>
                {optionsWithCategory.map(category => (
                  <Pressable
                    key={category.id}
                    onPress={() => setActiveCategory(category)}
                    style={[
                      styles.categoryButton,
                      activeCategory?.id === category.id &&
                        styles.activeCategoryButton,
                      {borderColor: mixWithWhite(category.color)},
                      category?.id === activeCategory.id && {
                        backgroundColor: mixWithWhite(category.color, 0.5),
                      },
                    ]}>
                    <Text
                      style={[
                        styles.categoryText,
                        activeCategory?.id === category.id && {
                          color: COLORS.mainColor,
                        },
                      ]}>
                      {category.title_ru}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            )}

            <FlatList
              data={activeCategory?.services}
              style={styles.optionList}
              keyExtractor={item => item.id.toString()}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => handleSelect(item)}>
                  <Text style={styles.optionText}>
                    {labelRenderer?.(item) || item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

export default CustomSelect;

const styles = StyleSheet.create({
  container: {width: '100%'},
  selectBox: {
    borderWidth: 1,
    borderColor: COLORS.tealColor,
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
  },
  selectedText: {fontSize: 16, color: '#000'},
  placeholderText: {fontSize: 16, color: '#aaa'},
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: '50%',
  },
  modalHeader: {
    backgroundColor: '#00AF9E',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    borderTopEndRadius: 8,
    borderTopStartRadius: 8,
  },
  modalTitle: {fontSize: 22, color: COLORS.mainColor},
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 5,
  },
  categoryButton: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.tealColor,
  },
  activeCategoryButton: {
    backgroundColor: COLORS.tealColor,
  },
  categoryText: {color: '#000'},
  optionList: {maxHeight: height * 0.5 - 110},
  option: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionText: {fontSize: 16, color: '#000'},
});
