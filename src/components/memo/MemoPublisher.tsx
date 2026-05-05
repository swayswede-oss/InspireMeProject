import { useEffect, useState } from 'react';
import Tiptap from '../Editor/Tiptap';
import { deleteMemo, listMemos, publishMemo, MemoRecord } from '../../api/memoClient';

interface MemoPublisherProps {
  authorRole: 'BOSS' | 'ADMIN' | 'TEACHER';
  allowedRecipients?: RecipientGroup[];
  defaultRecipient?: RecipientGroup;
  canDelete?: boolean;
  visibleRecipientRoles?: RecipientGroup[];
}

type RecipientGroup = 'TEACHER' | 'STUDENT' | 'ADMIN' | 'ALL';

const RECIPIENT_BADGE_CLASS: Record<RecipientGroup, string> = {
  ALL: 'bg-blue-100 text-blue-700 border border-blue-200',
  STUDENT: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
  TEACHER: 'bg-amber-100 text-amber-700 border border-amber-200',
  ADMIN: 'bg-violet-100 text-violet-700 border border-violet-200',
};

const stripHtml = (value: string): string =>
  value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const MemoPublisher = ({
  authorRole,
  allowedRecipients = ['ALL', 'TEACHER', 'STUDENT', 'ADMIN'],
  defaultRecipient = 'TEACHER',
  canDelete = true,
  visibleRecipientRoles,
}: MemoPublisherProps) => {
  const [memoContent, setMemoContent] = useState<string>('');
  const [recipientGroup, setRecipientGroup] = useState<RecipientGroup>(defaultRecipient);
  const [memos, setMemos] = useState<MemoRecord[]>([]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [deletingMemoId, setDeletingMemoId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [editorKey, setEditorKey] = useState(0);

  const visibleMemos = visibleRecipientRoles
    ? memos.filter((memo) => visibleRecipientRoles.includes(memo.recipient as RecipientGroup))
    : memos;

  useEffect(() => {
    listMemos()
      .then(setMemos)
      .catch(() => setErrorMessage('Could not load previously published memos.'));
  }, []);

  const handlePublish = async () => {
    const text = stripHtml(memoContent);
    if (!text) {
      setErrorMessage('Memo content is empty. Please write a memo before publishing.');
      return;
    }

    setIsPublishing(true);
    setErrorMessage(null);

    try {
      const saved = await publishMemo({ content: memoContent, recipientGroup });
      setMemos((prev) => [saved, ...prev]);
      setMemoContent('');
      setEditorKey((prev) => prev + 1);
    } catch {
      setErrorMessage('Unable to publish memo right now. Please try again.');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDelete = async (memoId: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this published memo?');
    if (!confirmed) {
      return;
    }

    setDeletingMemoId(memoId);
    setErrorMessage(null);

    try {
      await deleteMemo(memoId);
      setMemos((prev) => prev.filter((memo) => memo.id !== memoId));
    } catch {
      setErrorMessage('Unable to delete memo right now. Please try again.');
    } finally {
      setDeletingMemoId(null);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Internal Announcement / Memo</h2>
      <div className="mb-4">
        <label htmlFor="memo-recipient" className="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
          Send memo to
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${RECIPIENT_BADGE_CLASS[recipientGroup]}`}>
            {recipientGroup === 'ALL' ? 'All Recipients' : recipientGroup.charAt(0) + recipientGroup.slice(1).toLowerCase()}
          </span>
        </label>
        <select
          id="memo-recipient"
          value={recipientGroup}
          onChange={(e) => setRecipientGroup(e.target.value as RecipientGroup)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
        >
          {allowedRecipients.includes('ALL') && <option value="ALL">All Recipients</option>}
          {allowedRecipients.includes('TEACHER') && <option value="TEACHER">Teacher</option>}
          {allowedRecipients.includes('STUDENT') && <option value="STUDENT">Student</option>}
          {allowedRecipients.includes('ADMIN') && <option value="ADMIN">Admin</option>}
        </select>
      </div>
      <Tiptap key={editorKey} initialContent="<p>Type your announcement here...</p>" onChange={(html) => setMemoContent(html)} />

      {errorMessage && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </p>
      )}

      <div className="mt-4 flex justify-end">
        <button
          onClick={handlePublish}
          disabled={isPublishing}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {isPublishing ? 'Publishing...' : 'Publish Memo'}
        </button>
      </div>

      <div className="mt-6 border-t border-gray-200 pt-5">
        <h3 className="text-lg font-semibold text-gray-900">Published Memos</h3>
        {visibleMemos.length === 0 ? (
          <p className="mt-2 text-sm text-gray-500">No memos published yet.</p>
        ) : (
          <div className="mt-4 space-y-4">
            {visibleMemos.map((memo) => (
              <article key={memo.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wide text-gray-500">
                    <span>{memo.senderRole}</span>
                    <span className="text-gray-300">•</span>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 font-semibold normal-case tracking-normal ${RECIPIENT_BADGE_CLASS[memo.recipient as RecipientGroup] ?? ''}`}
                    >
                      To: {memo.recipient}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span>{new Date(memo.createdAt).toLocaleString()}</span>
                  </div>
                  {canDelete && (
                    <button
                      type="button"
                      onClick={() => handleDelete(memo.id)}
                      disabled={deletingMemoId === memo.id}
                      className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {deletingMemoId === memo.id ? 'Deleting...' : 'Delete'}
                    </button>
                  )}
                </div>
                <div
                  className="prose prose-sm max-w-none text-gray-800"
                  dangerouslySetInnerHTML={{ __html: memo.content }}
                />
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MemoPublisher;
