import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {Dispatch, FC, useCallback} from 'react';
import MainTitle from '../MainTitle/MainTitle';
import {COLORS, SIZES} from '@/theme/theme';
import FilterBtn from '../Filter/FilterBtn';
import Slider from 'rn-range-slider';
import Thumb from '../Filter/slider/Thumb';
import Rail from '../Filter/slider/Rail';
import RailSelected from '../Filter/slider/RailSelected';
import Label from '../Filter/slider/Label';
import FilterScroll from '../FilterScroll/FilterScroll';
import {useAppSelector} from '@/providers/redux/type';
import {FlatList} from 'react-native-gesture-handler';
import {useTranslation} from 'react-i18next';
import {retry} from '@reduxjs/toolkit/query';
import Diagramm from './components/Diagramm';

const choiceType = {
  choice: 'CHOICE',
  number: 'NUMBER',
  multi: 'MULTI_CHOICE',
};

interface IUseBottomSheetFilter {
  screenTitle: string;
  isFilterBlockVisible: object | null;
  setIsFilterBlockVisible: Dispatch<React.SetStateAction<object>>;
  changeFilterValueState?: () => void;
}

const BottomSheetFilter: FC<IUseBottomSheetFilter> = ({
  isFilterBlockVisible,
  setIsFilterBlockVisible,
  changeFilterValueState,
}) => {
  //slider configuration
  const {t} = useTranslation();
  const renderThumb = useCallback(() => <Thumb />, []);
  const renderRail = useCallback(() => <Rail />, []);
  const renderRailSelected = useCallback(() => <RailSelected />, []);
  const renderLabelPrice = useCallback(
    (value: number) => <Label value={value} text={t('sum')} />,
    [],
  );

  const renderLabelExp = useCallback(
    (value: number) => <Label value={value} text={t('years')} />,
    [],
  );

  //FILTER
  const {filterModal} = useAppSelector(state => state.filterModal);

  //
  // const sortFilteredItems = (): ReactNode => {
  //   return filterModal.map((item, index) => {
  //     return (
  //       <View key={item.id}>
  //         {/* Experience */}
  //         <Text style={styles.text}>Возраст</Text>
  //         <View style={styles.filterContainer}>
  //           <View
  //             style={{
  //               flexDirection: 'row',
  //               justifyContent: 'space-between',
  //               position: 'absolute',
  //               top: 0,
  //               width: '100%',
  //             }}>
  //             <Text style={styles.textAnchor}>0</Text>
  //             <Text style={styles.textAnchor}>99 лет</Text>
  //           </View>

  //         </View>
  //       </View>
  //     );
  //   });
  // };
  //

  return (
    <>
      <View>
        <View style={{alignSelf: 'center'}}>
          {/* <MainTitle title={'Фильтр'} /> */}
        </View>
        {/* FIlter Button */}
        <Text style={styles.text}>{t('characteristics')}</Text>

        <FlatList
          horizontal
          style={{marginTop: 10}}
          data={filterModal}
          showsHorizontalScrollIndicator={false}
          renderItem={({item}) => {
            return (
              <FilterBtn
                filterItem={item}
                setIsFilterBlockVisible={setIsFilterBlockVisible}
                isFilterBlockVisible={isFilterBlockVisible}
              />
            );
          }}
        />

        {/* <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scrollBtn}>
          {filterModal.map((filterItem, index) => (
            <FilterBtn
              key={index}
              filterItem={filterItem}
              setIsFilterBlockVisible={setIsFilterBlockVisible}
              isFilterBlockVisible={isFilterBlockVisible}
            />
          ))} */}
        {/* </ScrollView> */}
      </View>

      {filterModal.map((filter: any, index: number) => {
        if (filter.characteristic_type === choiceType.multi) {
          return (
            <View key={index}>
              {isFilterBlockVisible &&
                isFilterBlockVisible[`${filter.id}`]?.active && (
                  <View style={styles.filterContainer}>
                    <Text style={styles.text}>{filter.title_ru}</Text>
                    <FilterScroll
                      arr={filter?.options}
                      filterId={filter?.id}
                      isFilterBlockVisible={isFilterBlockVisible}
                      setIsFilterBlockVisible={setIsFilterBlockVisible}
                    />
                  </View>
                )}
            </View>
          );
        } else if (filter.characteristic_type === choiceType.number) {
          return (
            <View>
              {isFilterBlockVisible[`${filter.id}`]?.active && (
                <>
                  <Diagramm interval={filter?.options[0]?.intervals} />
                  <View style={[{flexDirection: 'row'}]}>
                    <View style={styles.thumb} />
                    <View style={[styles.thumb, {right: 0}]} />
                    <Slider
                      min={filter?.options[0]?.min_value}
                      max={filter?.options[0]?.max_value}
                      step={1}
                      renderThumb={renderThumb}
                      renderRail={renderRail}
                      renderRailSelected={renderRailSelected}
                      renderLabel={renderLabelPrice}
                      minRange={0}
                      // floatingLabel={true}
                      style={{flex: 1}}
                    />
                  </View>
                </>
              )}
            </View>
          );
        }
      })}
    </>
  );
};

export default BottomSheetFilter;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // backgroundColor: 'red',
  },
  text: {
    textAlign: 'left',
    color: COLORS.blackColor,
    fontWeight: '300',
    fontSize: SIZES.medium,
    marginTop: 10,
  },
  scrollBtn: {
    marginVertical: 10,
  },
  marker: {
    width: 20,
    aspectRatio: 1,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'red',
    backgroundColor: COLORS.mainColor,
  },
  marker2: {
    width: 400,
    aspectRatio: 1,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'red',
    backgroundColor: COLORS.mainColor,
  },
  filterContainer: {
    marginTop: 10,
  },
  thumb: {
    width: 24,
    aspectRatio: 1,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: COLORS.grayColor,
    position: 'absolute',
    bottom: 0,
    backgroundColor: COLORS.grayColor,
  },
  textAnchor: {
    fontSize: SIZES.xsmall,
    fontWeight: '200',
    color: COLORS.blackColor,
  },
});
