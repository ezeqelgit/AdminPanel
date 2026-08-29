import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Input } from '@/components/input/Input'
import { ScrollList } from '@/components/scroll-list/ScrollList'
import { useAppDispatch, useAppSelector } from '@/hooks/store'
import { useDebouncedValue } from '@/hooks/use-debounced-value'
import {
  deleteMember,
  fetchMembers,
  fetchMoreMembers,
} from '@/stores/members/members.slice'
import { deleteTag, fetchMoreTags, fetchTags } from '@/stores/tags/tags.slice'
import { ListItem, type ListItemData } from '../list-item/ListItem'

export function List() {
  const dispatch = useAppDispatch()
  const { pathname } = useLocation()
  const isTags = pathname.startsWith('/AdminPanel/Tags')
  const user = useAppSelector((state) => state.authorization.user)
  const canDelete = Boolean(user?.admin)

  const membersState = useAppSelector((state) => state.members)
  const tagsState = useAppSelector((state) => state.tags)

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search, 300)

  useEffect(() => {
    if (isTags) {
      void dispatch(fetchTags(debouncedSearch))
      return
    }

    void dispatch(fetchMembers(debouncedSearch))
  }, [debouncedSearch, dispatch, isTags])

  const items: ListItemData[] = isTags
    ? tagsState.tags.map((item) => ({
        id: item.tag,
        subtitle: `#${item.tag}`,
      }))
    : membersState.members.map((member) => ({
        id: String(member.memberID),
        title: member.username,
      }))

  const status = isTags ? tagsState.status : membersState.status
  const loadingMore = isTags ? tagsState.loadingMore : membersState.loadingMore
  const hasMore = isTags ? tagsState.hasMore : membersState.hasMore

  return (
    <>
      <Input
        placeholder={isTags ? 'Search tags' : 'Search members'}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <ScrollList
        loading={status === 'loading' && items.length === 0}
        loadingMore={loadingMore}
        hasMore={hasMore}
        itemsCount={items.length}
        onLoadMore={() => {
          if (isTags) {
            void dispatch(fetchMoreTags())
            return
          }
          void dispatch(fetchMoreMembers())
        }}
      >
        {items.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            showIcon={!isTags}
            onDelete={
              canDelete && user
                ? (id) => {
                    if (isTags) {
                      void dispatch(deleteTag(id))
                      return
                    }
                    void dispatch(deleteMember(Number(id)))
                  }
                : undefined
            }
          />
        ))}
      </ScrollList>
    </>
  )
}
