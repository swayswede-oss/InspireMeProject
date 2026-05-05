import { useEffect, useState } from 'react';
import { listMemos, MemoRecord } from '../../api/memoClient';

interface MemoInboxProps {
  visibleRecipientRoles: Array<'TEACHER' | 'STUDENT' | 'ADMIN' | 'ALL'>;
  title?: string;
}

const RECIPIENT_BADGE_CLASS: Record<'TEACHER' | 'STUDENT' | 'ADMIN' | 'ALL', string> = {
  ALL: 'bg-blue-100 text-blue-700 border border-blue-200',
  STUDENT: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
  TEACHER: 'bg-amber-100 text-amber-700 border border-amber-200',
  ADMIN: 'bg-violet-100 text-violet-700 border border-violet-200',
};

const MemoInbox = ({ visibleRecipientRoles, title = 'Studio Memos' }: MemoInboxProps) => {
  const [memos, setMemos] = useState<MemoRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    listMemos()
      .then((allMemos) => {
        setMemos(allMemos.filter((memo) => visibleRecipientRoles.includes(memo.recipient as 'TEACHER' | 'STUDENT' | 'ADMIN' | 'ALL')));
      })
      .catch(() => setErrorMessage('Could not load memos right now.'))
      .finally(() => setLoading(false));
  }, [visibleRecipientRoles]);

  return (
    <section className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      <p className="mt-2 text-gray-600">Only memos intended for your role are shown below.</p>

      {errorMessage && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {loading ? (
        <p className="mt-4 text-gray-500">Loading memos...</p>
      ) : memos.length === 0 ? (
        <p className="mt-4 text-gray-500">No memos for your role yet.</p>
      ) : (
        <div className="mt-4 space-y-4">
          {memos.map((memo) => (
            <article key={memo.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs uppercase tracking-wide text-gray-500">
                <span>{memo.senderRole}</span>
                <span className="text-gray-300">•</span>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 font-semibold normal-case tracking-normal ${RECIPIENT_BADGE_CLASS[memo.recipient as 'TEACHER' | 'STUDENT' | 'ADMIN' | 'ALL'] ?? ''}`}
                >
                  To: {memo.recipient}
                </span>
                <span className="text-gray-300">•</span>
                <span>{new Date(memo.createdAt).toLocaleString()}</span>
              </div>
              <div className="prose prose-sm max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: memo.content }} />
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default MemoInbox;
