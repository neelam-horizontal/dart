/* eslint-disable */
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  // MagnifyingGlassIcon,
} from '@radix-ui/react-icons';
// import { debounce } from '@sitecore-search/common';
import type { SearchResultsInitialState, SearchResultsStoreState } from '@sitecore-search/react';
import {
  WidgetDataType,
  useSearchResults,
  useSearchResultsSelectedFilters,
  widget,
} from '@sitecore-search/react';
import {
  AccordionFacets,
  ArticleCard,
  FacetItem,
  Pagination,
  Presence,
  SearchResultsAccordionFacets,
  Select,
  SortSelect,
} from '@sitecore-search/ui';

import styles from './styles.module.css';
import SearchPreview from '../SearchPreview';

type ArticleModel = {
  id: string;
  type?: string;
  title?: string;
  name?: string;
  subtitle?: string;
  url?: string;
  description?: string;
  content_text?: string;
  image_url?: string;
  source_id?: string;
};
type ArticlesSearchResultsProps = {
  defaultSortType?: SearchResultsStoreState['sortType'];
  defaultPage?: SearchResultsStoreState['page'];
  defaultItemsPerPage?: SearchResultsStoreState['itemsPerPage'];
  defaultKeyphrase?: SearchResultsStoreState['keyphrase'];
};
type InitialState = SearchResultsInitialState<'itemsPerPage' | 'keyphrase' | 'page' | 'sortType'>;
const buildRangeLabel = (min: number | undefined, max: number | undefined): string => {
  return typeof min === 'undefined'
    ? `< $${max}`
    : typeof max === 'undefined'
    ? ` > $${min}`
    : `$${min} - $${max}`;
};
const buildFacetLabel = (selectedFacet: any) => {
  if ('min' in selectedFacet || 'max' in selectedFacet) {
    return `${selectedFacet.facetLabel}: ${buildRangeLabel(selectedFacet.min, selectedFacet.max)}`;
  }
  return `${selectedFacet.facetLabel}: ${selectedFacet.valueLabel}`;
};
export const SearchResultsWithInputComponent = ({
  defaultSortType = 'featured_desc',
  defaultPage = 1,
  defaultKeyphrase = '',
  defaultItemsPerPage = 24,
}: ArticlesSearchResultsProps) => {
  const {
    widgetRef,
    actions: {
      // onKeyphraseChange,
      onResultsPerPageChange,
      onPageNumberChange,
      onRemoveFilter,
      onSortChange,
      onFacetClick,
      onClearFilters,
      onItemClick,
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    state: { sortType, page, itemsPerPage },
    queryResult: {
      isFetching,
      isLoading,
      data: {
        total_item: totalItems = 0,
        sort: { choices: sortChoices = [] } = {},
        facet: facets = [],
        content: articles = [],
      } = {},
    },
  } = useSearchResults<ArticleModel, InitialState>({
    state: {
      sortType: defaultSortType,
      page: defaultPage,
      itemsPerPage: defaultItemsPerPage,
      keyphrase: defaultKeyphrase,
    },
  });
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  // const keyphraseChangeFn = debounce((e) => {
  //   onKeyphraseChange({
  //     keyphrase: e.target.value,
  //   });
  // }, 200);
  const selectedSortIndex = sortChoices.findIndex((s) => s.name === sortType);
  const selectedFacetsFromApi = useSearchResultsSelectedFilters();
  if (isLoading) {
    return (
      <div className={styles['sitecore-loader-container']}>
        <Presence present={isLoading}>
          <svg
            aria-busy={isLoading}
            aria-hidden={!isLoading}
            focusable="false"
            role="progressbar"
            viewBox="0 0 20 20"
            className={styles['sitecore-loader-animation']}
          >
            <path d="M7.229 1.173a9.25 9.25 0 1 0 11.655 11.412 1.25 1.25 0 1 0-2.4-.698 6.75 6.75 0 1 1-8.506-8.329 1.25 1.25 0 1 0-.75-2.385z" />
          </svg>
        </Presence>
      </div>
    );
  }
  return (
    <div ref={widgetRef} className={styles['sitecore-wrapper']}>
      <div className="inline-flex">
        <div className={styles['sitecore-input']}>
          <SearchPreview
            rfkId={'rfkid_11'}
            key="search-preview"
            defaultValue=""
            autoSuggestionItems={5}
            resultSuggestionItems={5}
          />
          {/* <input onChange={(e) => keyphraseChangeFn(e)} />
          <MagnifyingGlassIcon fill="#CC0000" /> */}
        </div>
      </div>
      <div className={styles['sitecore-main-area']}>
        {isFetching && (
          <div className={styles['sitecore-loader-container']}>
            <Presence present={true}>
              <svg
                aria-busy={true}
                aria-hidden={false}
                focusable="false"
                role="progressbar"
                viewBox="0 0 20 20"
                className={styles['sitecore-loader-animation']}
              >
                <path d="M7.229 1.173a9.25 9.25 0 1 0 11.655 11.412 1.25 1.25 0 1 0-2.4-.698 6.75 6.75 0 1 1-8.506-8.329 1.25 1.25 0 1 0-.75-2.385z" />
              </svg>
            </Presence>
          </div>
        )}
        {totalItems > 0 && (
          <>
            <section className={styles['sitecore-left-area']}>
              {selectedFacetsFromApi.length > 0 && (
                <button onClick={onClearFilters} className={styles['sitecore-clear-filters']}>
                  Clear Filters
                </button>
              )}
              <ul className={styles['sitecore-selected-filters-list']}>
                {selectedFacetsFromApi.map((selectedFacet) => (
                  <li
                    key={`${selectedFacet.facetId}${selectedFacet.facetLabel}${selectedFacet.valueLabel}`}
                    className={styles['sitecore-selected-filters-list-item']}
                  >
                    <span className={styles['sitecore-selected-filters-list-item-text']}>
                      {buildFacetLabel(selectedFacet)}
                    </span>
                    <button
                      onClick={() => onRemoveFilter(selectedFacet)}
                      className={styles['sitecore-selected-filters-list-item-button']}
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>
              <SearchResultsAccordionFacets
                defaultFacetTypesExpandedList={[]}
                onFacetTypesExpandedListChange={() => {}}
                onFacetValueClick={onFacetClick}
                className={styles['sitecore-accordion-facets-root']}
              >
                {facets.map((f) => (
                  <AccordionFacets.Facet
                    facetId={f.name}
                    key={f.name}
                    className={styles['sitecore-accordion-facets-facet']}
                  >
                    <AccordionFacets.Header className={styles['sitecore-accordion-header']}>
                      <AccordionFacets.Trigger className={styles['sitecore-accordion-trigger']}>
                        {f.label}
                      </AccordionFacets.Trigger>
                    </AccordionFacets.Header>
                    <AccordionFacets.Content>
                      <AccordionFacets.ValueList
                        className={styles['sitecore-accordion-value-list']}
                      >
                        {f.value.map((v, index) => (
                          <FacetItem
                            {...{
                              index,
                              facetValueId: v.id,
                            }}
                            key={v.id}
                            className={styles['sitecore-accordion-item']}
                          >
                            <AccordionFacets.ItemCheckbox
                              className={styles['sitecore-accordion-item-checkbox']}
                            >
                              <AccordionFacets.ItemCheckboxIndicator
                                className={styles['sitecore-accordion-item-checkbox-indicator']}
                              >
                                <CheckIcon />
                              </AccordionFacets.ItemCheckboxIndicator>
                            </AccordionFacets.ItemCheckbox>
                            <AccordionFacets.ItemLabel
                              className={styles['sitecore-accordion-item-checkbox-label']}
                            >
                              {v.text} {v.count && `(${v.count})`}
                            </AccordionFacets.ItemLabel>
                          </FacetItem>
                        ))}
                      </AccordionFacets.ValueList>
                    </AccordionFacets.Content>
                  </AccordionFacets.Facet>
                ))}
              </SearchResultsAccordionFacets>
            </section>
            <section className={styles['sitecore-right-area']}>
              {/* Sort Select */}
              <section className={styles['sitecore-right-top-area']}>
                {totalItems && (
                  <div className={styles['sitecore-query-summary']}>
                    Showing {itemsPerPage * (page - 1) + 1} -{' '}
                    {itemsPerPage * (page - 1) + articles.length} of {totalItems} results
                  </div>
                )}
                <SortSelect.Root
                  defaultValue={sortChoices[selectedSortIndex]?.name}
                  onValueChange={onSortChange}
                >
                  <SortSelect.Trigger className={styles['sitecore-sort-select-trigger']}>
                    <SortSelect.SelectValue className={styles['sitecore-sort-select-value']}>
                      {selectedSortIndex > -1 ? sortChoices[selectedSortIndex].label : ''}
                    </SortSelect.SelectValue>
                    <SortSelect.Icon className={styles['sitecore-sort-select-icon']} />
                  </SortSelect.Trigger>
                  <SortSelect.Content className={styles['sitecore-sort-select-content']}>
                    <SortSelect.Viewport className={styles['sitecore-sort-select-viewport']}>
                      {sortChoices.map((option) => (
                        <SortSelect.Option
                          value={option}
                          key={option.name}
                          className={styles['sitecore-sort-select-option']}
                        >
                          <SortSelect.OptionText
                            className={styles['sitecore-sort-select-option-text']}
                          >
                            {option.label}
                          </SortSelect.OptionText>
                        </SortSelect.Option>
                      ))}
                    </SortSelect.Viewport>
                  </SortSelect.Content>
                </SortSelect.Root>
              </section>

              {/* Results */}
              <div className={styles['sitecore-grid']}>
                {articles.map((a, index) => (
                  <ArticleCard.Root
                    key={a.id}
                    article={a as ArticleModel}
                    className={styles['sitecore-article-root']}
                  >
                    <ArticleCard.Title className={styles['sitecore-article-title']}>
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          onItemClick({
                            id: a.id,
                            index,
                            sourceId: a.source_id,
                          });
                        }}
                        className={styles['sitecore-article-link']}
                      >
                        {a.title || a.name}
                      </a>
                    </ArticleCard.Title>
                    <ArticleCard.Content className={styles['sitecore-artice-content']}>
                      <ArticleCard.Image className={styles['sitecore-article-image']} />
                      {a.content_text}
                    </ArticleCard.Content>
                  </ArticleCard.Root>
                ))}
              </div>

              <div className={styles['sitecore-page-controls']}>
                <div>
                  <label>Results Per Page</label>
                  <Select.Root
                    defaultValue={String(defaultItemsPerPage)}
                    onValueChange={(v) =>
                      onResultsPerPageChange({
                        numItems: Number(v),
                      })
                    }
                  >
                    <Select.Trigger className={styles['sitecore-generic-select-trigger']}>
                      <Select.SelectValue className={styles['sitecore-generic-select-value']} />
                      <Select.Icon className={styles['sitecore-generic-select-icon']} />
                    </Select.Trigger>
                    <Select.SelectContent className={styles['sitecore-generic-select-content']}>
                      <Select.Viewport className={styles['sitecore-generic-select-viewport']}>
                        <Select.SelectItem
                          value="24"
                          className={styles['sitecore-generic-select-option']}
                        >
                          <SortSelect.OptionText
                            className={styles['sitecore-generic-select-option-text']}
                          >
                            24
                          </SortSelect.OptionText>
                        </Select.SelectItem>

                        <Select.SelectItem
                          value="48"
                          className={styles['sitecore-generic-select-option']}
                        >
                          <SortSelect.OptionText
                            className={styles['sitecore-generic-select-option-text']}
                          >
                            48
                          </SortSelect.OptionText>
                        </Select.SelectItem>

                        <Select.SelectItem
                          value="64"
                          className={styles['sitecore-generic-select-option']}
                        >
                          <SortSelect.OptionText
                            className={styles['sitecore-generic-select-option-text']}
                          >
                            64
                          </SortSelect.OptionText>
                        </Select.SelectItem>
                      </Select.Viewport>
                    </Select.SelectContent>
                  </Select.Root>
                </div>
                <div>
                  <Pagination.Root
                    currentPage={page}
                    defaultCurrentPage={1}
                    totalPages={totalPages}
                    onPageChange={(v) =>
                      onPageNumberChange({
                        page: v,
                      })
                    }
                    className={styles['sitecore-pagination-root']}
                  >
                    <Pagination.PrevPage
                      onClick={(e) => e.preventDefault()}
                      className={styles['sitecore-pagination-prev-page']}
                    >
                      <ArrowLeftIcon />
                    </Pagination.PrevPage>
                    <Pagination.Pages className={styles['sitecore-pagination-pages']}>
                      {(pagination) =>
                        Pagination.paginationLayout(pagination, {
                          boundaryCount: 1,
                          siblingCount: 1,
                        }).map(({ page, type }) =>
                          type === 'page' ? (
                            <Pagination.Page
                              key={page}
                              aria-label={`Page ${page}`}
                              page={page as number}
                              onClick={(e) => e.preventDefault()}
                              className={styles['sitecore-pagination-page']}
                            >
                              {page}
                            </Pagination.Page>
                          ) : (
                            <span key={type}>...</span>
                          )
                        )
                      }
                    </Pagination.Pages>
                    <Pagination.NextPage
                      onClick={(e) => e.preventDefault()}
                      className={styles['sitecore-pagination-next-page']}
                    >
                      <ArrowRightIcon />
                    </Pagination.NextPage>
                  </Pagination.Root>
                </div>
              </div>
            </section>
          </>
        )}
        {totalItems <= 0 && !isFetching && (
          <div className={styles['sitecore-no-results']}>
            <h3>0 Results</h3>
          </div>
        )}
      </div>
    </div>
  );
};
const SearchResultsWithInputWidget = widget(
  SearchResultsWithInputComponent,
  WidgetDataType.SEARCH_RESULTS,
  'content'
);
export default SearchResultsWithInputWidget;
