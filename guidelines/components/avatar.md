# Avatar

`SlAvatar` — User or entity representation.

## Import

```tsx
import { SlAvatar } from '@stoovles/shoelace-make-kit';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `image` | `string` | — | Image URL |
| `label` | `string` | — | Accessible label (required) |
| `initials` | `string` | — | Fallback initials when no image |
| `shape` | `'circle' \| 'square' \| 'rounded'` | `'circle'` | Avatar shape |
| `loading` | `'eager' \| 'lazy'` | `'eager'` | Image loading behavior |

## Custom Properties

| CSS Custom Property | Description |
|---------------------|-------------|
| `--size` | Avatar diameter (e.g., `3rem`) |

## Events

| Event | Description |
|-------|-------------|
| `onSlError` | Image failed to load (falls back to initials or default icon) |

## Examples

### Image

```tsx
<SlAvatar image="https://example.com/avatar.jpg" label="User Name" />
```

### Initials

```tsx
<SlAvatar initials="AB" label="Ada Byron" />
```

### Shapes

```tsx
<SlAvatar shape="circle" initials="CI" label="Circle" />
<SlAvatar shape="square" initials="SQ" label="Square" />
<SlAvatar shape="rounded" initials="RD" label="Rounded" />
```

### Custom size

```tsx
<SlAvatar initials="LG" label="Large" style={{ '--size': '4rem' }} />
```

### Avatar group

Stack avatars with negative margin for overlap:

```tsx
<div style={{ display: 'flex' }}>
  {users.map((user, i) => (
    <SlAvatar
      key={user.id}
      image={user.avatarUrl}
      label={user.name}
      style={{ marginLeft: i > 0 ? '-0.75rem' : '0', '--size': '2.5rem' }}
    />
  ))}
</div>
```
