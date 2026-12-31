import { Button } from '../core/Button';
import * as S from './styles';
import { useState } from 'react';

const OLD_DOMAIN = 'chat.elpato.dev';
const NEW_DOMAIN = 'https://chat.emy.dev';

export const DomainChangeWarningModal = () => {
  const [hasConfirmed, setHasConfirmed] = useState(false);

  if (location.hostname != OLD_DOMAIN) return null;

  return (
    <S.Container>

      <div>
        <p>👋<b>Hey there,</b></p>

        <p>
          You are using our old domain. We are moving to
        </p>

        <p>
          <em>
            {NEW_DOMAIN}
          </em>
        </p>

        <p>Please update any bookmarks in your browser and obs sources as this url will stop working.</p>
        <p>Don&apos;t worry you won&apos;t lose any of your data.</p>

        <p><i>
          I&apos;m consolidating all my apps into a single domain to reduce costs, sorry for the inconvenience :c
        </i>
        </p>

        <div>
          <input
            id='old-domain-confirmation-checkbox'
            checked={hasConfirmed}
            onChange={(e) => setHasConfirmed(e.target.checked)}
            type='checkbox'
          />

          <label
            htmlFor='old-domain-confirmation-checkbox'
          >
            👍 I have updated my OBS sources
          </label>
        </div>

        <Button
          $variant='outline'
          onClick={() => { location.replace(NEW_DOMAIN); }}
          disabled={!hasConfirmed}>Redirect to new domain
        </Button>

      </div>
    </S.Container>
  );
};
